import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Star, X, Plus, Minus, Heart, Flame, ShieldAlert, Sparkles } from 'lucide-react';

export const FoodDetailModal = ({ item, restaurant, onClose }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const { wishlist, toggleWishlist, isWishlisted } = useAuth();

  if (!item) return null;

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
    ingredients,
    nutrition,
    image,
  } = item;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 space-y-4 max-h-[90vh] flex flex-col">
        
        {/* Modal Image Header */}
        <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 flex-shrink-0">
          <img src={image} alt={name} className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Wishlist Button */}
          <button
            onClick={() => toggleWishlist(id)}
            className="absolute top-4 left-4 p-2.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md text-slate-700 dark:text-slate-200 hover:text-rose-500 transition-colors shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

          {/* Badges */}
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md ${
                isVegan
                  ? 'bg-emerald-600 text-white'
                  : isVeg
                  ? 'bg-emerald-500 text-white'
                  : 'bg-rose-600 text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-white" />
              {isVegan ? '100% Vegan' : isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            </span>

            {isBestseller && (
              <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-extrabold flex items-center gap-1 shadow-md">
                <Flame className="w-3.5 h-3.5 fill-white" /> Bestseller
              </span>
            )}
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-slate-800 dark:text-slate-200">
          
          <div className="space-y-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white leading-snug">{name}</h3>
              <span className="text-xl font-extrabold text-orange-600 dark:text-orange-400">${price.toFixed(2)}</span>
            </div>
            
            {rating && (
              <div className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{rating}</span>
                <span>({ratingCount} reviews)</span>
              </div>
            )}
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>

          {/* Ingredients */}
          {ingredients && ingredients.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Ingredients</h4>
              <div className="flex flex-wrap gap-1.5">
                {ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Nutrition Facts */}
          {nutrition && (
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Nutrition Overview</h4>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/60 dark:border-orange-800/40">
                  <div className="text-xs font-bold text-orange-700 dark:text-orange-400">{nutrition.calories}</div>
                  <div className="text-[10px] text-slate-500 font-medium">Calories</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{nutrition.protein}</div>
                  <div className="text-[10px] text-slate-500 font-medium">Protein</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{nutrition.carbs}</div>
                  <div className="text-[10px] text-slate-500 font-medium">Carbs</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{nutrition.fats}</div>
                  <div className="text-[10px] text-slate-500 font-medium">Fats</div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer Action */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">Total Price</div>
            <div className="text-lg font-extrabold text-slate-900 dark:text-white">
              ${(price * (quantity > 0 ? quantity : 1)).toFixed(2)}
            </div>
          </div>

          {quantity === 0 ? (
            <button
              onClick={() => addToCart(item, restaurant || { id: 'rest-1', name: 'FreshBite Kitchen' })}
              className="px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-lg shadow-orange-600/30 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add to Cart
            </button>
          ) : (
            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-orange-600 text-white font-bold text-sm shadow-md">
              <button
                onClick={() => updateQuantity(id, -1)}
                className="p-1 hover:bg-orange-700 rounded-lg transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-6 text-center font-extrabold">{quantity}</span>
              <button
                onClick={() => updateQuantity(id, 1)}
                className="p-1 hover:bg-orange-700 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default FoodDetailModal;
