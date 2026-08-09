import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RESTAURANTS } from '../data/mockData';
import RestaurantCard from '../components/RestaurantCard';
import FoodItemCard from '../components/FoodItemCard';
import { Heart, Utensils } from 'lucide-react';

export const Wishlist = () => {
  const { wishlist } = useAuth();

  // Find saved restaurants
  const wishlistedRestaurants = RESTAURANTS.filter((r) => wishlist.includes(r.id));

  // Find saved dishes
  const allDishes = RESTAURANTS.flatMap((r) => r.menu.map((dish) => ({ ...dish, restaurant: r })));
  const wishlistedDishes = allDishes.filter((d) => wishlist.includes(d.id));

  const isEmpty = wishlistedRestaurants.length === 0 && wishlistedDishes.length === 0;

  if (isEmpty) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-rose-100 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center mx-auto shadow-inner">
          <Heart className="w-12 h-12" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Your Wishlist is Empty</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Save your favorite restaurants and top dishes by clicking the heart icon while browsing!
          </p>
        </div>

        <Link
          to="/restaurants"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-lg shadow-orange-600/25 transition-all"
        >
          <Utensils className="w-4 h-4" />
          <span>Explore Restaurants</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Heart className="w-8 h-8 text-rose-500 fill-rose-500" /> Your Favorite Picks
        </h1>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
          Quickly re-order your favorite dining spots and dishes saved in your wishlist
        </p>
      </div>

      {/* Saved Restaurants */}
      {wishlistedRestaurants.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Favorite Restaurants ({wishlistedRestaurants.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistedRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      )}

      {/* Saved Dishes */}
      {wishlistedDishes.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Saved Food Items ({wishlistedDishes.length})</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {wishlistedDishes.map((dish) => (
              <FoodItemCard key={dish.id} item={dish} restaurant={dish.restaurant} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default Wishlist;
