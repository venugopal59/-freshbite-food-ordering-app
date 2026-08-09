import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import FoodDetailModal from './FoodDetailModal';
import { Star, Plus, Minus, Flame, Heart, Info } from 'lucide-react';

export const FoodItemCard = ({ item, restaurant }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const { isWishlisted, toggleWishlist } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);

  const cartItem = cartItems.find((i) => i.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;
  const isFav = isWishlisted(item.id);

  const {
    id,
    name,
    price,
    rating,
    ratingCount,
    isVeg,
    isVegan,
    isBestseller,
    description,
    image,
  } = item;

  return (
    <>
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow flex flex-col sm:flex-row justify-between gap-4 relative group">
        
        {/* Dish Details */}
        <div className="flex-1 space-y-2 cursor-pointer" onClick={() => setModalOpen(true)}>
          <div className="flex items-center gap-2">
            
            {/* Veg / Non-Veg / Vegan Badge */}
            <div
              className={`w-4 h-4 rounded-sm flex items-center justify-center p-[2px] ${
                isVegan
                  ? 'border border-emerald-500 bg-emerald-50'
                  : isVeg
                  ? 'badge-veg'
                  : 'badge-nonveg'
              }`}
              title={isVegan ? 'Vegan' : isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  isVegan ? 'bg-emerald-500' : isVeg ? 'badge-veg-dot' : 'badge-nonveg-dot'
                }`}
              />
            </div>

            {/* Vegan Pill Tag */}
            {isVegan && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-[10px] font-extrabold border border-emerald-200 dark:border-emerald-800">
                🌱 Vegan
              </span>
            )}

            {/* Bestseller Badge */}
            {isBestseller && (
              <span className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 text-[10px] font-extrabold flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-500 fill-amber-500" /> Bestseller
              </span>
            )}
          </div>

          <h4 className="text-base font-bold text-slate-800 dark:text-white leading-snug group-hover:text-orange-600 transition-colors">
            {name}
          </h4>
          
          <div className="flex items-center gap-3">
            <span className="text-base font-extrabold text-slate-900 dark:text-white">${price.toFixed(2)}</span>
            
            {rating && (
              <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{rating}</span>
                <span className="text-slate-400">({ratingCount})</span>
              </div>
            )}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">{description}</p>
        </div>

        {/* Dish Image & Add Controller */}
        <div className="relative w-full sm:w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 self-center">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => setModalOpen(true)}
            loading="lazy"
          />

          {/* Wishlist Heart */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(id);
            }}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-rose-500 shadow-sm"
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

          {/* Add / Quantity Button Overlay */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
            {quantity === 0 ? (
              <button
                onClick={() => addToCart(item, restaurant)}
                className="px-5 py-1.5 rounded-xl bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800 hover:border-orange-500 shadow-md font-bold text-xs uppercase tracking-wider hover:bg-orange-600 hover:text-white transition-all transform active:scale-95 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            ) : (
              <div className="flex items-center gap-2 px-2 py-1 rounded-xl bg-orange-600 text-white shadow-md font-bold text-xs">
                <button
                  onClick={() => updateQuantity(id, -1)}
                  className="p-1 hover:bg-orange-700 rounded-lg transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-4 text-center font-extrabold">{quantity}</span>
                <button
                  onClick={() => updateQuantity(id, 1)}
                  className="p-1 hover:bg-orange-700 rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Detail Modal */}
      {modalOpen && (
        <FoodDetailModal
          item={item}
          restaurant={restaurant}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
};

export default FoodItemCard;
