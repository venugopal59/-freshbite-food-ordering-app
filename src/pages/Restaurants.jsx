import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RESTAURANTS } from '../data/mockData';
import RestaurantCard from '../components/RestaurantCard';
import CategoryFilter from '../components/CategoryFilter';
import { Search, SlidersHorizontal, Utensils, RotateCcw } from 'lucide-react';

export const Restaurants = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'all';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [isVeganOnly, setIsVeganOnly] = useState(false);
  const [isTopRatedOnly, setIsTopRatedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('rating');

  const filteredRestaurants = useMemo(() => {
    return RESTAURANTS.filter((restaurant) => {
      // Category match
      if (selectedCategory !== 'all' && restaurant.category !== selectedCategory) {
        return false;
      }

      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = restaurant.name.toLowerCase().includes(query);
        const matchesCuisine = restaurant.cuisines.some((c) => c.toLowerCase().includes(query));
        const matchesMenu = restaurant.menu.some((item) => item.name.toLowerCase().includes(query));

        if (!matchesName && !matchesCuisine && !matchesMenu) {
          return false;
        }
      }

      // Pure Veg Filter
      if (isVegOnly) {
        const hasVeg = restaurant.menu.some((m) => m.isVeg);
        if (!hasVeg) return false;
      }

      // Vegan Filter
      if (isVeganOnly) {
        const hasVegan = restaurant.menu.some((m) => m.isVegan);
        if (!hasVegan) return false;
      }

      // Top Rated (>= 4.7)
      if (isTopRatedOnly && restaurant.rating < 4.7) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'deliveryTime') {
        const timeA = parseInt(a.deliveryTime);
        const timeB = parseInt(b.deliveryTime);
        return timeA - timeB;
      }
      if (sortBy === 'costAsc') {
        return a.costForTwo - b.costForTwo;
      }
      if (sortBy === 'costDesc') {
        return b.costForTwo - a.costForTwo;
      }
      return 0;
    });
  }, [selectedCategory, searchQuery, isVegOnly, isVeganOnly, isTopRatedOnly, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setIsVegOnly(false);
    setIsVeganOnly(false);
    setIsTopRatedOnly(false);
    setSortBy('rating');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Title & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Explore Restaurants</h1>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
            Discover top-rated dining spots & cloud kitchens in your city
          </p>
        </div>

        {/* Search Bar Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search restaurants or cuisines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 rounded-2xl text-sm border border-slate-200 dark:border-slate-800 focus:border-orange-400 focus:outline-none shadow-2xs font-medium text-slate-800 dark:text-white placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Category Pills Slider */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          setSearchParams(catId !== 'all' ? { category: catId } : {});
        }}
      />

      {/* Filters & Sorting Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xs">
        
        {/* Toggle Pills */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsVegOnly(!isVegOnly)}
            className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
              isVegOnly
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
            <span>Pure Veg</span>
          </button>

          <button
            onClick={() => setIsVeganOnly(!isVeganOnly)}
            className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
              isVeganOnly
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <span>🌱 Vegan Only</span>
          </button>

          <button
            onClick={() => setIsTopRatedOnly(!isTopRatedOnly)}
            className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
              isTopRatedOnly
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-400 shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
            }`}
          >
            <span>Ratings 4.7+</span>
          </button>

          {(isVegOnly || isVeganOnly || isTopRatedOnly || selectedCategory !== 'all' || searchQuery) && (
            <button
              onClick={resetFilters}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
          <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          <span>Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-orange-400 cursor-pointer"
          >
            <option value="rating">Rating: High to Low</option>
            <option value="deliveryTime">Delivery Time: Fastest</option>
            <option value="costAsc">Cost: Low to High</option>
            <option value="costDesc">Cost: High to Low</option>
          </select>
        </div>

      </div>

      {/* Restaurant Grid */}
      {filteredRestaurants.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 border border-slate-100 dark:border-slate-800 text-center space-y-4 max-w-md mx-auto my-12">
          <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-950/40 text-orange-600 flex items-center justify-center mx-auto">
            <Utensils className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">No Restaurants Found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            We couldn't find any dining spots matching your search or filters. Try resetting your criteria!
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition-colors shadow-md"
          >
            Reset All Filters
          </button>
        </div>
      )}

    </div>
  );
};

export default Restaurants;
