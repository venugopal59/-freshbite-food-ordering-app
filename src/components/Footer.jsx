import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Heart, Send, ShieldCheck, Clock, Award } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 mt-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Badges Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-slate-800 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-2xl bg-slate-800/60 border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Super Fast Delivery</h4>
              <p className="text-xs text-slate-400">Hot & fresh food at your doorstep under 30 mins</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-2xl bg-slate-800/60 border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">100% Hygienic Standards</h4>
              <p className="text-xs text-slate-400">Partnered with top safety certified restaurants</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-2xl bg-slate-800/60 border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Best Price Guarantee</h4>
              <p className="text-xs text-slate-400">Exclusive promo codes & instant discounts</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-orange flex items-center justify-center text-white">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Fresh<span className="text-orange-500">Bite</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Discover the best food & drinks in your city. FreshBite connects food lovers with top local culinary spots for fast, hassle-free online ordering.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Company</h5>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
              <li><Link to="/restaurants" className="hover:text-orange-400 transition-colors">Restaurants</Link></li>
              <li><Link to="/about" className="hover:text-orange-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-orange-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/profile" className="hover:text-orange-400 transition-colors">User Profile</Link></li>
            </ul>
          </div>

          {/* Cuisines */}
          <div>
            <h5 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Cuisines</h5>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/restaurants?category=pizza" className="hover:text-orange-400 transition-colors">Gourmet Pizzas</Link></li>
              <li><Link to="/restaurants?category=burgers" className="hover:text-orange-400 transition-colors">Smash Burgers</Link></li>
              <li><Link to="/restaurants?category=biryani" className="hover:text-orange-400 transition-colors">Royal Biryani</Link></li>
              <li><Link to="/restaurants?category=asian" className="hover:text-orange-400 transition-colors">Asian & Wok</Link></li>
              <li><Link to="/restaurants?category=healthy" className="hover:text-orange-400 transition-colors">Healthy Salads</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h5 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Stay Hungry</h5>
            <p className="text-xs text-slate-400 mb-3">Subscribe for weekly secret discount promo codes!</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full px-3 py-2 rounded-xl bg-slate-800 text-xs border border-slate-700 focus:outline-none focus:border-orange-500 text-white"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white transition-colors flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FreshBite Inc. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Foodies Everywhere</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
