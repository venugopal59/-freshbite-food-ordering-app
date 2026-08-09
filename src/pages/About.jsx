import React from 'react';
import { UtensilsCrossed, ShieldCheck, Zap, Heart, Award, Users } from 'lucide-react';

export const About = () => {
  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Header */}
      <section className="relative bg-slate-900 text-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider border border-orange-500/30">
            Our Story & Mission
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Revolutionizing Food Delivery with <br />
            <span className="text-orange-500">Speed, Passion & Taste</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            FreshBite was founded with a simple goal: connecting hungry food lovers with top local culinary artisans, ensuring every dish arrives hot, fresh, and on time.
          </p>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-orange-600">500+</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">Partner Restaurants</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-orange-600">30 Min</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">Average Delivery Time</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-orange-600">100k+</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">Happy Foodies</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-orange-600">4.9★</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">Customer Rating</div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Our Core Principles</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">What drives our team every single day</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-4 text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 flex items-center justify-center mx-auto">
              <Zap className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Uncompromised Speed</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              We leverage smart logistics and route optimization so your order gets dispatched immediately.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-4 text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Hygiene & Safety</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Partnered only with top safety-certified kitchens using tamper-proof packaging.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-4 text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center mx-auto">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Culinary Passion</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Celebrating diverse flavors and supporting local restaurants with low commission fees.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
