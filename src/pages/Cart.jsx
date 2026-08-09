import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Utensils,
} from 'lucide-react';

export const Cart = () => {
  const {
    cartItems,
    activeRestaurant,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    appliedCoupon,
    subtotal,
    deliveryFee,
    taxes,
    discountAmount,
    grandTotal,
    totalItemCount,
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const navigate = useNavigate();

  const handleApplyCouponSubmit = (e) => {
    e.preventDefault();
    if (couponCode.trim()) {
      applyCoupon(couponCode.trim());
      setCouponCode('');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-orange-100 dark:bg-orange-950/40 text-orange-600 flex items-center justify-center mx-auto shadow-inner">
          <ShoppingBag className="w-12 h-12" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Your Cart is Empty</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Looks like you haven't added anything to your cart yet. Explore top restaurants near you to satisfy your appetite!
          </p>
        </div>

        <Link
          to="/restaurants"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-lg shadow-orange-600/25 transition-all"
        >
          <Utensils className="w-4 h-4" />
          <span>Browse Restaurants</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Title */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Your Food Cart</h1>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
            Ordering from <span className="font-bold text-slate-800 dark:text-slate-200">{activeRestaurant?.name}</span>
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 p-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
        >
          <Trash2 className="w-4 h-4" /> Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Items ({totalItemCount})</h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {cartItems.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  
                  {/* Thumbnail & Title */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover bg-slate-100 dark:bg-slate-800 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-3 h-3 rounded-sm border p-[1px] flex items-center justify-center ${
                            item.isVeg ? 'border-emerald-600' : 'border-rose-600'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'
                            }`}
                          />
                        </span>
                        <h4 className="text-sm font-bold text-slate-800 dark:text-white truncate">{item.name}</h4>
                      </div>
                      <div className="text-xs font-extrabold text-slate-900 dark:text-white mt-1">
                        ${(item.price * item.quantity).toFixed(2)}
                        <span className="text-[10px] text-slate-400 font-normal ml-1">
                          (${item.price.toFixed(2)} each)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Modifier */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-2 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-xs">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-4 text-center font-extrabold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Delivery Location Preview Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white">Delivering to Home</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">42 Artisan Way, Downtown Food Court, Apt 4B</p>
              </div>
            </div>
            <span className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">Default</span>
          </div>

        </div>

        {/* Right Column: Coupon & Bill Summary */}
        <div className="space-y-6">
          
          {/* Coupon Promo Box */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Tag className="w-4 h-4 text-orange-500" /> Apply Coupon
            </h4>

            {appliedCoupon ? (
              <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <div>
                    <span className="font-extrabold">{appliedCoupon.code}</span>
                    <p className="text-[10px] text-emerald-700 dark:text-emerald-400">{appliedCoupon.description}</p>
                  </div>
                </div>
                <button
                  onClick={removeCoupon}
                  className="font-bold text-rose-600 hover:underline text-[11px]"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCouponSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. FRESH50"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 focus:border-orange-400 focus:outline-none font-mono uppercase text-slate-800 dark:text-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs transition-colors"
                >
                  Apply
                </button>
              </form>
            )}

            <div className="text-[11px] text-slate-400 space-y-1 pt-1 border-t border-slate-100 dark:border-slate-800">
              <p>💡 Try <span className="font-mono font-bold text-orange-600 dark:text-orange-400">FRESH50</span> for 50% off or <span className="font-mono font-bold text-orange-600 dark:text-orange-400">FRESH20</span> for 20% off!</p>
            </div>
          </div>

          {/* Bill Breakdown */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">Bill Details</h4>

            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400 font-medium">
              <div className="flex items-center justify-between">
                <span>Item Subtotal</span>
                <span className="font-bold text-slate-800 dark:text-white">${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between">
                <span>Delivery Fee</span>
                {deliveryFee === 0 ? (
                  <span className="font-bold text-emerald-600 uppercase">Free</span>
                ) : (
                  <span className="font-bold text-slate-800 dark:text-white">${deliveryFee.toFixed(2)}</span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span>Taxes & GST (5%)</span>
                <span className="font-bold text-slate-800 dark:text-white">${taxes.toFixed(2)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                  <span>Coupon Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="border-t border-slate-100 dark:border-slate-800 pt-3 flex items-center justify-between text-base font-extrabold text-slate-900 dark:text-white">
                <span>To Pay</span>
                <span className="text-xl text-orange-600 dark:text-orange-400">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm shadow-lg shadow-orange-600/25 transition-all transform active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-semibold pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Safe & Secure Checkout Guaranteed</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Cart;
