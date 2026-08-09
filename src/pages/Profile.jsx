import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { RESTAURANTS } from '../data/mockData';
import RestaurantCard from '../components/RestaurantCard';
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  Clock,
  LogOut,
  Edit2,
  CheckCircle2,
  ShieldCheck,
  Plus,
  Bike,
} from 'lucide-react';

export const Profile = () => {
  const { user, logout, updateProfile, orders, wishlist } = useAuth();
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'profile', 'addresses', 'wishlist'
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
  });

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  // Find wishlisted restaurants
  const wishlistedRestaurants = RESTAURANTS.filter((r) => wishlist.includes(r.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Profile Header Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-orange-500 shadow-md flex-shrink-0"
          />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{user?.name}</h1>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{user?.email}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{user?.phone}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-bold text-xs hover:bg-rose-100 transition-colors flex items-center gap-2 border border-rose-200 dark:border-rose-800"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" /> Order History ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'wishlist'
              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Heart className="w-4 h-4 text-rose-500" /> Wishlist ({wishlist.length})
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'addresses'
              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <MapPin className="w-4 h-4" /> Saved Addresses ({user?.addresses?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
            activeTab === 'profile'
              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <User className="w-4 h-4" /> Edit Profile
        </button>
      </div>

      {/* TAB CONTENT: ORDER HISTORY */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {orders.length > 0 ? (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-extrabold text-slate-900 dark:text-white">
                        {order.restaurantName || 'FreshBite Food Spot'}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">Order ID: {order.id}</p>
                  </div>

                  <div className="text-xs text-slate-500 font-semibold sm:text-right">
                    <div>{new Date(order.date).toLocaleDateString()}</div>
                    <div className="text-sm font-extrabold text-orange-600 dark:text-orange-400">
                      ${typeof order.totalPaid === 'number' ? order.totalPaid.toFixed(2) : order.totalPaid}
                    </div>
                  </div>
                </div>

                {/* Items in order */}
                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {order.items?.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <span>{item.quantity}x {item.name}</span>
                      <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate max-w-xs">{order.deliveryAddress}</span>
                  </div>
                  <span className="font-bold text-orange-600">{order.deliverySlot || 'Delivered'}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <p className="font-bold">No orders placed yet.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: WISHLIST */}
      {activeTab === 'wishlist' && (
        <div>
          {wishlistedRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistedRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800">
              <Heart className="w-12 h-12 text-rose-300 mx-auto mb-2" />
              <p className="font-bold">Your wishlist is empty.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: SAVED ADDRESSES */}
      {activeTab === 'addresses' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {user?.addresses?.map((addr) => (
            <div key={addr.id} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-2">
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[10px] font-extrabold uppercase">
                {addr.tag}
              </span>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed mt-2">{addr.address}</p>
              <p className="text-[11px] text-slate-400 font-semibold">Phone: {addr.phone}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: EDIT PROFILE */}
      {activeTab === 'profile' && (
        <form onSubmit={handleProfileSave} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-xs max-w-lg space-y-4">
          <h3 className="text-base font-bold text-slate-800 dark:text-white">Update Personal Details</h3>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Phone Number</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md transition-colors"
          >
            Save Changes
          </button>
        </form>
      )}

    </div>
  );
};

export default Profile;
