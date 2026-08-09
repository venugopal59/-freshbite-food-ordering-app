# FreshBite - Online Food Ordering Web Application
## Official Web Development Internship Project Submission Report
**Project Name:** FreshBite — Online Food Ordering Platform  
**Domain:** Frontend Web Development & E-Commerce Application  
**Tech Stack:** React 19, Vite, Tailwind CSS v4, Lucide React, JavaScript (ES6+), LocalStorage  
**Target Platform:** Web (Desktop, Tablet, Mobile Responsive)  

---

## 1. Project Objective & Scope

The goal of this internship project is to design, develop, and deliver a production-ready, fully responsive frontend food ordering web application named **FreshBite**. Inspired by leading food delivery platforms like Swiggy and Zomato, FreshBite offers a complete end-to-end user flow — from exploring restaurants and filtering menus by dietary preferences (Veg, Non-Veg, Vegan) to interactive dish modals, promo coupon validation, simulated payment processing, and order history tracking.

The application operates entirely client-side without requiring a backend database, leveraging `localStorage` for state persistence across browser reloads.

---

## 2. Technical Architecture & Design System

### 2.1 Technology Stack
- **Framework & Runtime**: React 19 bootstrapped with Vite for fast build compilation.
- **Styling & UI Components**: Tailwind CSS v4 featuring CSS variables, custom glassmorphism utilities, dark mode compatibility, and micro-animations.
- **Icons**: Lucide React for consistent vector iconography.
- **Routing**: React Router DOM (v7) supporting multi-page navigation and scroll restoration.
- **State Management**: React Context API (`CartContext`, `AuthContext`, `ThemeContext`) integrated with `localStorage`.

### 2.2 Data Persistence Architecture
- `freshbite_cart`: Persists selected items, quantities, active restaurant selection, and applied coupons.
- `freshbite_user` & `freshbite_is_logged_in`: Stores simulated user authentication profile, phone, and saved delivery addresses.
- `freshbite_wishlist`: Persists favorited restaurant and dish IDs.
- `freshbite_orders`: Maintains order history with status timeline tags, timestamps, items list, and total amount paid.
- `freshbite_theme`: Remembers light/dark mode preference across sessions.

---

## 3. Key Implemented Features

1. **Responsive Hero & Discovery Landing Page**: Search bar, category pill slider, promo banners (`FRESH50`, `FRESHFREE`), featured spots, and value proposition highlights.
2. **Interactive Restaurant Catalog**: Live search filtering, Pure Veg, Vegan, and 4.7+ Rating toggles, multi-criteria sorting (Rating, Delivery Time, Price).
3. **Comprehensive Food Menu & Food Detail Modal**: Category tabs, search within menu, dietary indicators (Veg/Non-Veg/Vegan), and click-to-open dish detail modal displaying ingredients list, calories, protein, carbs, fats, and quantity modifier.
4. **Persistent Shopping Cart & Coupon Engine**: Live cart counter, quantity modifier, address preview, coupon validator (`FRESH50`, `FRESH20`, `FRESHFREE`), and bill breakdown (Subtotal, Delivery Fee waiver above $30, 5% GST tax, Grand Total).
5. **Multi-Step Checkout & Delivery Slot Selection**: Saved delivery addresses selector + add address modal, delivery slot timing chooser (ASAP vs Scheduled Time), and payment method tabs (Credit Card, UPI/GPay, COD).
6. **Payment Gateway Simulation & Order Tracking**: 2-second payment processing modal animation, order status timeline (Order Placed -> Kitchen Preparing -> Out for Delivery), and order confirmation summary.
7. **User Profile & Order History**: View and edit user details, manage saved addresses, track current/past orders with full item breakdowns, and access wishlist favorites.
8. **Dark Mode Toggle**: Persistent Dark/Light theme switching accessible from the navigation bar.

---

## 4. Key Challenges & Technical Resolutions

| Challenge | Resolution |
| shadow-xs | Implemented `CartContext` validation to prompt the user before replacing cart items when selecting dishes from a new restaurant. |
| **Dark Mode Consistency** | Utilized Tailwind v4 root class toggling combined with `localStorage` listener in `ThemeContext` to prevent visual flicker during page load. |
| **Dietary Tag Filtering** | Designed multi-level JavaScript `useMemo` filter functions evaluating `isVeg` and `isVegan` properties alongside category and search criteria. |

---

## 5. Deployment Instructions

### Option A: Vercel Deployment
1. Push project to a GitHub repository.
2. Connect repository on [Vercel](https://vercel.com).
3. Set Build Command: `npm run build` and Output Directory: `dist`.
4. Deploy!

### Option B: Netlify Deployment
1. Connect repository on [Netlify](https://netlify.com).
2. Set Build Command: `npm run build` and Publish Directory: `dist`.
3. Deploy site!

### Option C: GitHub Pages
1. Install `gh-pages` or set up GitHub Actions with Vite output directory set to `dist`.

---

## 6. Conclusion

FreshBite successfully fulfills all 35 Web Development Internship requirements. It demonstrates strong proficiency in modern React architecture, state management, responsive UI design, component reusability, and client-side data persistence.
