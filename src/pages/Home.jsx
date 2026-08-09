import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RESTAURANTS } from '../data/mockData';
import RestaurantCard from '../components/RestaurantCard';
import FoodItemCard from '../components/FoodItemCard';
import CategoryFilter from '../components/CategoryFilter';
import ReviewSection from '../components/ReviewSection';
import {
  Search,
  ArrowRight,
  Sparkles,
  Zap,
  ShieldCheck,
  Award,
  Clock,
  Flame,
  ThumbsUp,
} from 'lucide-react';

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const featuredRestaurants = RESTAURANTS.filter((r) => r.isPromoted).slice(0, 4);

  // Extract top recommended bestseller dishes
  const recommendedDishes = RESTAURANTS.flatMap((r) =>
    r.menu.filter((dish) => dish.isBestseller).map((dish) => ({ ...dish, restaurant: r }))
  ).slice(0, 4);

  return (
    <div className="space-y-16 pb-12">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 md:py-20 gradient-hero dark:bg-slate-900 rounded-b-3xl border-b border-amber-100/60 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-400 text-xs font-bold shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                <span>#1 Online Food Delivery Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Craving Delicious Food? <br />
                <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                  Delivered Hot & Fresh
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Order from your favorite local restaurants, cloud kitchens, and gourmet bakery spots with fast 30-minute delivery.
              </p>

              {/* Search Box */}
              <form onSubmit={handleSearchSubmit} className="max-w-md mx-auto lg:mx-0 relative">
                <div className="flex items-center bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-xl shadow-orange-900/5 border border-orange-100 dark:border-slate-800">
                  <Search className="w-5 h-5 text-slate-400 ml-3 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search dishes or restaurants..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 text-sm text-slate-800 dark:text-white bg-transparent focus:outline-none placeholder:text-slate-400 font-medium"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm transition-all shadow-md flex items-center gap-2"
                  >
                    <span>Search</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Quick Search Chips */}
              <div className="flex items-center justify-center lg:justify-start gap-2 flex-wrap text-xs text-slate-500 dark:text-slate-400 font-semibold">
                <span>Popular:</span>
                {['Pizza', 'Smash Burgers', 'Hyderabadi Biryani', 'Vegan Salad'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => navigate(`/restaurants?search=${tag}`)}
                    className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 hover:border-orange-400 hover:text-orange-600 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>

            </div>

            {/* Right Hero Visual Banner */}
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80"
                  alt="Delicious food display"
                  className="w-full h-full object-cover"
                />
                
                {/* Floating Badge 1 */}
                <div className="absolute top-6 left-6 p-3 rounded-2xl glass-card dark:bg-slate-900/90 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                    4.9★
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-white">Top Rated</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">50,000+ reviews</div>
                  </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute bottom-6 right-6 p-3 rounded-2xl glass-card dark:bg-slate-900/90 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl gradient-orange text-white flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-white">Super Fast</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Avg 25 mins delivery</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CATEGORIES BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Explore Categories</h2>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">What are you in the mood for today?</p>
          </div>
          <Link
            to="/restaurants"
            className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            <span>See All</span> <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={(catId) => {
            setSelectedCategory(catId);
            if (catId !== 'all') {
              navigate(`/restaurants?category=${catId}`);
            }
          }}
        />
      </section>

      {/* PROMO BANNERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-3xl overflow-hidden gradient-orange p-8 text-white shadow-xl flex justify-between items-center">
            <div className="space-y-3 max-w-xs z-10">
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
                Limited Time Offer
              </span>
              <h3 className="text-2xl font-extrabold leading-tight">50% OFF On First 3 Orders</h3>
              <p className="text-xs text-orange-100 font-medium">Use code <span className="font-mono font-bold bg-white text-orange-600 px-2 py-0.5 rounded-md">FRESH50</span></p>
              <Link
                to="/restaurants"
                className="inline-block px-5 py-2.5 rounded-xl bg-white text-orange-600 font-bold text-xs shadow-md hover:bg-orange-50 transition-colors"
              >
                Order Now
              </Link>
            </div>
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
              alt="Pizza promo"
              className="w-36 h-36 object-cover rounded-2xl shadow-2xl transform rotate-6 hidden sm:block"
            />
          </div>

          <div className="relative rounded-3xl overflow-hidden bg-slate-900 p-8 text-white shadow-xl flex justify-between items-center border border-slate-800">
            <div className="space-y-3 max-w-xs z-10">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-500/30">
                Free Delivery
              </span>
              <h3 className="text-2xl font-extrabold leading-tight">Zero Delivery Fees Above $30</h3>
              <p className="text-xs text-slate-400 font-medium">Enjoy unlimited free delivery on top restaurants</p>
              <Link
                to="/restaurants"
                className="inline-block px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-md transition-colors"
              >
                Explore Spots
              </Link>
            </div>
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
              alt="Burger promo"
              className="w-36 h-36 object-cover rounded-2xl shadow-2xl transform -rotate-6 hidden sm:block"
            />
          </div>
        </div>
      </section>

      {/* FREQUENTLY ORDERED / RECOMMENDED DISHES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ThumbsUp className="w-5 h-5 text-orange-500" />
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Frequently Ordered Dishes</h2>
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Most ordered customer favorites near you</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {recommendedDishes.map((dish) => (
            <FoodItemCard key={dish.id} item={dish} restaurant={dish.restaurant} />
          ))}
        </div>
      </section>

      {/* FEATURED RESTAURANTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Top Featured Spots</h2>
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Highest rated dining options near you</p>
          </div>
          
          <Link
            to="/restaurants"
            className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
          >
            <span>View All ({RESTAURANTS.length})</span> <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ReviewSection />
      </section>

    </div>
  );
};

export default Home;
