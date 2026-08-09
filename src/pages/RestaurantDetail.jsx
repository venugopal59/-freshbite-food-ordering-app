import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { RESTAURANTS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import FoodItemCard from '../components/FoodItemCard';
import {
  Star,
  Clock,
  MapPin,
  Search,
  ArrowLeft,
  ShoppingBag,
  Info,
} from 'lucide-react';

export const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { totalItemCount, grandTotal } = useCart();

  const restaurant = RESTAURANTS.find((r) => r.id === id || r.slug === id);

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchMenuQuery, setSearchMenuQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('all'); // 'all', 'veg', 'vegan'

  if (!restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Restaurant Not Found</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">The dining spot you requested could not be located.</p>
        <Link
          to="/restaurants"
          className="inline-block px-5 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs"
        >
          Back to Restaurants
        </Link>
      </div>
    );
  }

  // Extract menu categories dynamically
  const menuCategories = ['All', ...new Set(restaurant.menu.map((item) => item.category))];

  // Filter menu items
  const filteredMenuItems = restaurant.menu.filter((item) => {
    // Category match
    if (activeCategory !== 'All' && item.category !== activeCategory) {
      return false;
    }
    // Dietary match
    if (dietaryFilter === 'veg' && !item.isVeg) {
      return false;
    }
    if (dietaryFilter === 'vegan' && !item.isVegan) {
      return false;
    }
    // Search match
    if (searchMenuQuery.trim()) {
      const q = searchMenuQuery.toLowerCase().trim();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      if (!matchName && !matchDesc) return false;
    }
    return true;
  });

  return (
    <div className="pb-24 space-y-8">
      
      {/* Back Button & Hero Header Banner */}
      <div className="relative bg-slate-900 text-white">
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={restaurant.bannerImage || restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
        </div>

        {/* Back Link */}
        <div className="absolute top-6 left-4 sm:left-8 z-10">
          <button
            onClick={() => navigate(-1)}
            className="px-3.5 py-2 rounded-xl bg-black/40 backdrop-blur-md hover:bg-black/60 text-white text-xs font-bold transition-all flex items-center gap-2 border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        </div>

        {/* Header Overlay Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10 pb-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-200 space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{restaurant.name}</h1>
                  {restaurant.isPromoted && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                  {restaurant.cuisines.join(', ')} • {restaurant.address}
                </p>
              </div>

              {/* Rating Box */}
              <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-2 rounded-2xl border border-emerald-200 dark:border-emerald-800 self-start sm:self-auto">
                <Star className="w-5 h-5 fill-emerald-600 text-emerald-600" />
                <div>
                  <div className="text-base font-extrabold text-emerald-800 dark:text-emerald-400">{restaurant.rating}</div>
                  <div className="text-[10px] text-emerald-600 font-semibold">{restaurant.reviewsCount}+ ratings</div>
                </div>
              </div>
            </div>

            {/* Quick Metadata Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-600 dark:text-slate-400 pt-1">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span>{restaurant.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span>{restaurant.distance} away</span>
                </div>
                <div>${restaurant.costForTwo} for two</div>
              </div>

              {restaurant.discountBadge && (
                <div className="px-3 py-1 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 font-bold border border-orange-200 dark:border-orange-800 text-xs flex items-center gap-1">
                  🔥 {restaurant.discountBadge}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* MENU SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Menu Search & Dietary Filter Toggle Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search dishes in menu..."
              value={searchMenuQuery}
              onChange={(e) => setSearchMenuQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 rounded-xl text-xs border border-slate-200 dark:border-slate-800 focus:border-orange-400 focus:outline-none font-medium text-slate-800 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDietaryFilter(dietaryFilter === 'veg' ? 'all' : 'veg')}
              className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                dietaryFilter === 'veg'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 shadow-2xs'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <span>Veg Only</span>
            </button>

            <button
              onClick={() => setDietaryFilter(dietaryFilter === 'vegan' ? 'all' : 'vegan')}
              className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
                dietaryFilter === 'vegan'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 shadow-2xs'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <span>🌱 Vegan</span>
            </button>
          </div>
        </div>

        {/* Category Tabs Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Food Items List */}
        {filteredMenuItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredMenuItems.map((item) => (
              <FoodItemCard key={item.id} item={item} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 text-center space-y-2 border border-slate-100 dark:border-slate-800">
            <Info className="w-8 h-8 text-slate-400 mx-auto" />
            <h4 className="font-bold text-slate-700 dark:text-white">No dishes match your filters</h4>
            <p className="text-xs text-slate-400">Try clearing your search query or dietary selection.</p>
          </div>
        )}

      </div>

      {/* Floating Bottom Cart Bar */}
      {totalItemCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 animate-slide-down">
          <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between border border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-orange flex items-center justify-center font-extrabold text-white">
                {totalItemCount}
              </div>
              <div>
                <div className="text-xs text-slate-400 font-medium">{totalItemCount} {totalItemCount === 1 ? 'item' : 'items'} added</div>
                <div className="text-sm font-extrabold">${grandTotal.toFixed(2)}</div>
              </div>
            </div>

            <Link
              to="/cart"
              className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2"
            >
              <span>View Cart</span>
              <ShoppingBag className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

    </div>
  );
};

export default RestaurantDetail;
