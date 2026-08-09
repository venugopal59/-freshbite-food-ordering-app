import React, { useState } from 'react';
import { CUSTOMER_REVIEWS } from '../data/mockData';
import { Star, MessageSquarePlus, CheckCircle2 } from 'lucide-react';

export const ReviewSection = () => {
  const [reviews, setReviews] = useState(CUSTOMER_REVIEWS);
  const [showAddReview, setShowAddReview] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: '',
    restaurantName: 'The Gourmet Pizza Co.',
  });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const created = {
      id: `rev-${Date.now()}`,
      name: newReview.name,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      rating: Number(newReview.rating),
      date: 'Just now',
      comment: newReview.comment,
      restaurantName: newReview.restaurantName,
    };

    setReviews([created, ...reviews]);
    setNewReview({ name: '', rating: 5, comment: '', restaurantName: 'The Gourmet Pizza Co.' });
    setShowAddReview(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Customer Reviews</h3>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">See what food lovers are saying about FreshBite</p>
        </div>

        <button
          onClick={() => setShowAddReview(!showAddReview)}
          className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-1.5"
        >
          <MessageSquarePlus className="w-4 h-4" /> Write a Review
        </button>
      </div>

      {/* Add Review Form */}
      {showAddReview && (
        <form onSubmit={handleReviewSubmit} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md space-y-4 animate-slide-down">
          <h4 className="text-sm font-bold text-slate-800 dark:text-white">Share Your Dining Experience</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Your Name"
              value={newReview.name}
              onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
              required
            />
            
            <select
              value={newReview.rating}
              onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold"
            >
              <option value={5}>⭐⭐⭐⭐⭐ 5 Stars</option>
              <option value={4}>⭐⭐⭐⭐ 4 Stars</option>
              <option value={3}>⭐⭐⭐ 3 Stars</option>
            </select>
          </div>

          <textarea
            placeholder="Write your review here..."
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none"
            rows={3}
            required
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddReview(false)}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-xl bg-orange-600 text-white font-bold text-xs shadow-md"
            >
              Post Review
            </button>
          </div>
        </form>
      )}

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev) => (
          <div key={rev.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">{rev.name}</div>
                  <div className="text-[10px] text-slate-400 font-semibold">{rev.restaurantName}</div>
                </div>
              </div>

              <div className="flex items-center gap-0.5 text-amber-400 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{rev.rating}.0</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
              "{rev.comment}"
            </p>

            <div className="text-[10px] text-slate-400 font-semibold text-right">
              {rev.date}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;
