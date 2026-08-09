import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  // Simulated default user if logged in
  const defaultUser = {
    name: 'Alex Morgan',
    email: 'alex.morgan@freshbite.com',
    phone: '+1 (555) 019-2834',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    addresses: [
      { id: 'addr-1', tag: 'Home', address: '42 Artisan Way, Downtown Food Court, Apt 4B', phone: '+1 (555) 019-2834' },
      { id: 'addr-2', tag: 'Work', address: '100 Innovation Tower, 8th Floor, Tech Hub', phone: '+1 (555) 012-9988' },
    ],
  };

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('freshbite_user');
      return saved ? JSON.parse(saved) : defaultUser;
    } catch {
      return defaultUser;
    }
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      const saved = localStorage.getItem('freshbite_is_logged_in');
      return saved ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('freshbite_wishlist');
      return saved ? JSON.parse(saved) : ['rest-1', 'piz-1', 'brg-1'];
    } catch {
      return ['rest-1', 'piz-1', 'brg-1'];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('freshbite_orders');
      if (saved) return JSON.parse(saved);
      // Default sample past order for demo
      return [
        {
          id: 'FB-948201',
          date: new Date(Date.now() - 86400000 * 2).toISOString(),
          restaurantName: 'The Gourmet Pizza Co.',
          items: [
            { id: 'piz-1', name: 'Truffle & Wild Mushroom Pizza', price: 16.99, quantity: 1 },
            { id: 'piz-4', name: 'Cheesy Garlic Breadsticks', price: 6.99, quantity: 1 },
          ],
          totalPaid: 26.23,
          status: 'Delivered',
          deliveryAddress: '42 Artisan Way, Downtown Food Court, Apt 4B',
          deliverySlot: 'Delivered ASAP',
        },
      ];
    } catch {
      return [];
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('freshbite_user', JSON.stringify(user));
      localStorage.setItem('freshbite_is_logged_in', JSON.stringify(isLoggedIn));
    } catch (e) {
      console.error(e);
    }
  }, [user, isLoggedIn]);

  useEffect(() => {
    try {
      localStorage.setItem('freshbite_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('freshbite_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  const login = (email, password) => {
    const loggedUser = {
      name: email.split('@')[0].replace('.', ' '),
      email,
      phone: '+1 (555) 999-0000',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      addresses: user?.addresses || defaultUser.addresses,
    };
    setUser(loggedUser);
    setIsLoggedIn(true);
    setAuthModalOpen(false);
  };

  const register = (name, email, password) => {
    const newUser = {
      name,
      email,
      phone: '+1 (555) 888-1111',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
      addresses: [],
    };
    setUser(newUser);
    setIsLoggedIn(true);
    setAuthModalOpen(false);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const updateProfile = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  const toggleWishlist = (itemId) => {
    setWishlist((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const isWishlisted = (itemId) => wishlist.includes(itemId);

  const addOrder = (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        login,
        register,
        logout,
        updateProfile,
        wishlist,
        toggleWishlist,
        isWishlisted,
        orders,
        addOrder,
        authModalOpen,
        setAuthModalOpen,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
