import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Star, Clock, MapPin, Heart, Sparkles } from 'lucide-react';

export const RestaurantCard = ({ restaurant }) => {
  const { isWishlisted, toggleWishlist } = useAuth();

  const {
    id,
    name,
    cuisines,
    rating,
    reviewsCount,
    deliveryTime,
    distance,
    costForTwo,
    isPromoted,
    discountBadge,
    image,
  } = restaurant;

  const isFavorite = isWishlisted(id);

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      {/* Image & Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(id);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md text-slate-700 dark:text-slate-200 hover:text-rose-500 transition-colors shadow-sm"
          title={isFavorite ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Promoted Tag */}
        {isPromoted && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-amber-500 text-white text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3 fill-white" /> Featured
          </span>
        )}

        {/* Discount Badge */}
        {discountBadge && (
          <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl bg-orange-600/90 backdrop-blur-md text-white text-xs font-bold tracking-wide shadow-md flex items-center gap-1">
            🔥 {discountBadge}
          </div>
        )}
      </div>

      {/* Card Details */}
      <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-orange-600 transition-colors line-clamp-1">
              {name}
            </h3>
            
            {/* Rating pill */}
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs font-bold flex-shrink-0">
              <Star className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
              <span>{rating}</span>
            </div>
          </div>

          {/* Cuisines */}
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 line-clamp-1">
            {cuisines.join(' • ')}
          </p>
        </div>

        {/* Info Grid */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-semibold">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-orange-500" />
            <span>{deliveryTime}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{distance}</span>
          </div>

          <div className="text-slate-900 dark:text-white font-bold">
            ${costForTwo} for two
          </div>
        </div>

        {/* CTA Link */}
        <Link
          to={`/restaurant/${id}`}
          className="w-full text-center py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-orange-950/40 text-slate-700 dark:text-slate-300 hover:text-orange-600 text-xs font-bold transition-colors block mt-2"
        >
          View Menu & Order →
        </Link>
      </div>
    </div>
  );
};

export default RestaurantCard;
