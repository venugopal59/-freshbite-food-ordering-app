import React, { createContext, useContext, useState, useEffect } from 'react';
import { PROMO_COUPONS } from '../data/mockData';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('freshbite_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeRestaurant, setActiveRestaurant] = useState(() => {
    try {
      const saved = localStorage.getItem('freshbite_restaurant');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem('freshbite_coupon');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [toastMessage, setToastMessage] = useState(null);

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('freshbite_cart', JSON.stringify(cartItems));
      if (cartItems.length === 0) {
        setActiveRestaurant(null);
        localStorage.removeItem('freshbite_restaurant');
      } else if (activeRestaurant) {
        localStorage.setItem('freshbite_restaurant', JSON.stringify(activeRestaurant));
      }
    } catch (e) {
      console.error('LocalStorage write error:', e);
    }
  }, [cartItems, activeRestaurant]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('freshbite_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('freshbite_coupon');
    }
  }, [appliedCoupon]);

  const showToast = (message, type = 'info') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const addToCart = (item, restaurant) => {
    // If adding from a different restaurant, reset cart with new item
    if (activeRestaurant && activeRestaurant.id !== restaurant.id && cartItems.length > 0) {
      const confirmReset = window.confirm(
        `Your cart contains items from "${activeRestaurant.name}". Do you want to clear your cart and add items from "${restaurant.name}"?`
      );
      if (!confirmReset) return;
      
      setCartItems([{ ...item, quantity: 1 }]);
      setActiveRestaurant(restaurant);
      showToast(`Cart reset & added ${item.name}`, 'success');
      return;
    }

    if (!activeRestaurant) {
      setActiveRestaurant(restaurant);
    }

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((i) => i.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });

    showToast(`Added ${item.name} to cart`, 'success');
  };

  const removeFromCart = (itemId) => {
    const targetItem = cartItems.find((i) => i.id === itemId);
    setCartItems((prevItems) => prevItems.filter((i) => i.id !== itemId));
    if (targetItem) {
      showToast(`Removed ${targetItem.name}`, 'warning');
    }
  };

  const updateQuantity = (itemId, delta) => {
    setCartItems((prevItems) => {
      return prevItems
        .map((i) => {
          if (i.id === itemId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean);
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setActiveRestaurant(null);
    setAppliedCoupon(null);
    localStorage.removeItem('freshbite_cart');
    localStorage.removeItem('freshbite_restaurant');
    localStorage.removeItem('freshbite_coupon');
  };

  const applyCoupon = (code) => {
    const formattedCode = code.trim().toUpperCase();
    const found = PROMO_COUPONS.find((c) => c.code === formattedCode);

    if (!found) {
      showToast('Invalid Coupon Code', 'error');
      return { success: false, message: 'Invalid Coupon Code' };
    }

    const currentSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (currentSubtotal < found.minOrder) {
      const msg = `Minimum order amount for ${found.code} is $${found.minOrder.toFixed(2)}`;
      showToast(msg, 'error');
      return { success: false, message: msg };
    }

    setAppliedCoupon(found);
    showToast(`Coupon ${found.code} applied successfully!`, 'success');
    return { success: true, message: 'Coupon applied!' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  };

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  let deliveryFee = subtotal > 0 ? 2.99 : 0;
  if (subtotal > 30 || (appliedCoupon && appliedCoupon.discountType === 'shipping')) {
    deliveryFee = 0;
  }

  const taxes = subtotal > 0 ? subtotal * 0.05 : 0; // 5% tax

  let discountAmount = 0;
  if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
    if (appliedCoupon.discountType === 'percentage') {
      const rawDiscount = (subtotal * appliedCoupon.value) / 100;
      discountAmount = Math.min(rawDiscount, appliedCoupon.maxDiscount);
    } else if (appliedCoupon.discountType === 'shipping') {
      discountAmount = 2.99;
    }
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee + taxes - discountAmount);
  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        activeRestaurant,
        appliedCoupon,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        subtotal,
        deliveryFee,
        taxes,
        discountAmount,
        grandTotal,
        totalItemCount,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
