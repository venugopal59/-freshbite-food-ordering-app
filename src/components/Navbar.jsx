import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  UtensilsCrossed,
  MapPin,
  Search,
  ShoppingBag,
  Heart,
  User,
  Sun,
  Moon,
  Menu as MenuIcon,
  X,
  ChevronDown,
  LogOut,
  Sparkles,
} from 'lucide-react';

export const Navbar = () => {
  const { totalItemCount } = useCart();
  const { user, isLoggedIn, logout, wishlist, setAuthModalOpen } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationModal, setLocationModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Downtown, Central City');
  const [userDropdown, setUserDropdown] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Location */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-11 h-11 rounded-2xl gradient-orange flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
                <UtensilsCrossed className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
                  FreshBite
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-500 -mt-1">
                  Food Delivered Fast
                </span>
              </div>
            </Link>

            {/* Location Selector (Desktop) */}
            <button
              onClick={() => setLocationModal(true)}
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 dark:bg-slate-800 hover:bg-orange-50/80 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
            >
              <MapPin className="w-4 h-4 text-orange-500" />
              <span className="max-w-[140px] truncate">{selectedCity}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          {/* Quick Search Bar (Desktop) */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search restaurants, cuisines or dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-100/80 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 rounded-xl text-sm border border-transparent focus:border-orange-400 focus:outline-none transition-all placeholder:text-slate-400 text-slate-800 dark:text-white"
              />
            </div>
          </form>

          {/* Navigation Links, Dark Mode, Wishlist, Profile & Cart */}
          <div className="hidden md:flex items-center gap-5">
            <Link
              to="/"
              className={`text-sm font-semibold transition-colors ${
                isActive('/') ? 'text-orange-600' : 'text-slate-600 dark:text-slate-300 hover:text-orange-500'
              }`}
            >
              Home
            </Link>

            <Link
              to="/restaurants"
              className={`text-sm font-semibold transition-colors ${
                isActive('/restaurants') ? 'text-orange-600' : 'text-slate-600 dark:text-slate-300 hover:text-orange-500'
              }`}
            >
              Restaurants
            </Link>

            <Link
              to="/about"
              className={`text-sm font-semibold transition-colors ${
                isActive('/about') ? 'text-orange-600' : 'text-slate-600 dark:text-slate-300 hover:text-orange-500'
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`text-sm font-semibold transition-colors ${
                isActive('/contact') ? 'text-orange-600' : 'text-slate-600 dark:text-slate-300 hover:text-orange-500'
              }`}
            >
              Contact
            </Link>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-rose-500 transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold bg-rose-500 text-white rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* User Profile / Auth Button */}
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <img src={user?.avatar} alt={user?.name} className="w-8 h-8 rounded-full object-cover border-2 border-orange-500" />
                  <span className="text-xs font-bold text-slate-800 dark:text-white max-w-[100px] truncate">{user?.name}</span>
                </button>

                {userDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 py-2 z-50 animate-slide-down">
                    <Link
                      to="/profile"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-800 hover:text-orange-600"
                    >
                      <User className="w-4 h-4" /> Profile & Orders
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setUserDropdown(false);
                      }}
                      className="w-full text-left flex items-center gap-2 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-white text-xs font-bold transition-colors"
              >
                Sign In
              </button>
            )}

            {/* Cart Button */}
            <Link
              to="/cart"
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm shadow-md shadow-orange-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              {totalItemCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold bg-white text-orange-600 rounded-full shadow-xs">
                  {totalItemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Navigation Icons */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-700 dark:text-slate-300"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <Link
              to="/wishlist"
              className="relative p-2 text-slate-700 dark:text-slate-300"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold bg-rose-500 text-white rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative p-2 text-slate-700 dark:text-slate-300"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItemCount > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold bg-orange-600 text-white rounded-full">
                  {totalItemCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-4 animate-slide-down">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search dishes or restaurants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white rounded-xl text-sm border border-transparent focus:border-orange-400 focus:outline-none placeholder:text-slate-400"
            />
          </form>

          <nav className="flex flex-col space-y-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-base font-semibold ${
                isActive('/') ? 'bg-orange-50 text-orange-600' : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              Home
            </Link>
            <Link
              to="/restaurants"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-base font-semibold ${
                isActive('/restaurants') ? 'bg-orange-50 text-orange-600' : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              All Restaurants
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-base font-semibold ${
                isActive('/about') ? 'bg-orange-50 text-orange-600' : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              About Us
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-base font-semibold ${
                isActive('/contact') ? 'bg-orange-50 text-orange-600' : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              Contact Us
            </Link>
            {isLoggedIn ? (
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-base font-semibold text-slate-700 dark:text-slate-200"
              >
                User Profile & Orders
              </Link>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthModalOpen(true);
                }}
                className="w-full text-left px-3 py-2 rounded-lg text-base font-semibold text-orange-600"
              >
                Sign In / Register
              </button>
            )}
          </nav>
        </div>
      )}

      {/* Location Modal */}
      {locationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" /> Select Delivery Location
              </h3>
              <button onClick={() => setLocationModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2">
              {['Downtown, Central City', 'Green Park, North District', 'Tech Hub, East Sector', 'West End Avenue'].map(
                (loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      setSelectedCity(loc);
                      setLocationModal(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                      selectedCity === loc
                        ? 'border-orange-500 bg-orange-50/50 text-orange-700 font-semibold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {loc}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
