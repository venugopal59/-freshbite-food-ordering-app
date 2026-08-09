# FreshBite - Online Food Ordering Web Application 🍕🍔

**FreshBite** is a modern, full-featured, production-ready frontend web application built for the **Web Development Internship**. Created using **React 19**, **Tailwind CSS v4**, **Vite**, and **React Router DOM**. Styled with rich glassmorphism aesthetics, warm food-inspired color palettes, Dark Mode support, micro-interactions, and mobile-first responsive design inspired by Swiggy & Zomato.

---

## 🌟 Complete Internship Features List (All 35 Requirements)

1. **Responsive Landing Page**: Hero banner with dish/cuisine search, popular category pills, promotional banners, featured spots grid, and brand highlights.
2. **Restaurant Categories**: Scrollable interactive category selector slider.
3. **Restaurant Listing Cards**: Card displaying high-res photos, ratings, cuisine tags, distance, delivery time, cost for two, and discount badges.
4. **Restaurant Search**: Live search bar filtering restaurants by name, cuisine, or menu items.
5. **Food Menu Display**: Restaurant banner header, category tabs, and food list.
6. **Food Search**: Search within menu dishes on restaurant pages.
7. **Category Filter**: Filter food dishes by Recommended, Starters, Main Course, Desserts, Beverages.
8. **Dietary Filters**: Toggle filters for **Veg**, **Non-Veg**, and **Vegan**.
9. **Food Details Modal**: Click any dish to open interactive modal showing nutrition facts (Calories, Protein, Carbs, Fats), ingredients list, dietary flags, and quantity controller.
10. **Add to Cart**: Quick Add to Cart button on food cards and detail modal.
11. **Increase/Decrease Quantity**: Live `+` / `-` quantity modifier buttons.
12. **Remove from Cart**: Delete item button in cart list.
13. **Live Cart Counter**: Dynamic item badge on Navbar and sticky mobile bottom cart bar.
14. **Automatic Price Calculation**: Real-time total calculation.
15. **Delivery Charges**: Automatic $2.99 fee (Free on orders over $30 or with `FRESHFREE` coupon).
16. **GST Calculation**: Automatic 5% GST tax calculation.
17. **Coupon System**: Apply codes (`FRESH50`, `FRESH20`, `FRESHFREE`) with instant discount validation.
18. **Special Offers Section**: Promotional discount banners on home page.
19. **Order Summary**: Breakdown of items, prices, delivery fee, taxes, and total payable.
20. **Checkout Page**: Multi-step checkout with address selection, delivery time slot, and payment options.
21. **Delivery Address Form**: Select saved addresses or add a new address via form.
22. **Delivery Time Selection**: Choose ASAP delivery or scheduled time slots.
23. **Payment Gateway Simulation**: Payment processing spinner animation for Cards, UPI / GPay, and Cash on Delivery.
24. **Order Success Page**: Order confirmation banner with estimated delivery timer.
25. **Simulated Order Tracking**: Live status progression timeline (Order Received -> Preparing -> Out for Delivery -> Delivered).
26. **User Login/Register (Simulated)**: Auth Modal with sign in, register, and guest login presets.
27. **User Profile Page**: View/edit profile details, manage saved addresses, and view past order history.
28. **Wishlist**: Persistent heart toggle saving favorite restaurants and dishes in `localStorage`.
29. **Customer Reviews & Ratings**: Customer reviews grid with review submission form.
30. **Frequently Ordered Section**: Recommended bestselling dishes on home page.
31. **Recommended Foods**: Curated food items list.
32. **Featured Restaurants**: Top-rated spots carousel/grid.
33. **Contact Section**: Contact form, support helpline, email, address, and FAQ accordion.
34. **About Section**: Brand story, achievement stats, and core principles.
35. **Footer**: Value proposition badges, quick links, cuisines, and newsletter form.
36. **BONUS - Dark Mode Toggle**: Persistent Light/Dark theme switching.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 & Custom CSS Utilities
- **Icons**: Lucide React
- **Routing**: React Router DOM (v7)
- **State & Storage**: React Context API + LocalStorage / SessionStorage

---

## 📂 Project Structure

```
p1/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── PROJECT_REPORT.md             # Official 1-2 page Internship Submission Report
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css                 # Design system tokens, dark mode, glassmorphism
    ├── context/
    │   ├── CartContext.jsx       # Cart state, subtotal, tax, coupon logic & persistence
    │   ├── AuthContext.jsx       # User auth state, profile, wishlist, orders history
    │   └── ThemeContext.jsx      # Dark Mode theme toggle
    ├── data/
    │   └── mockData.js           # Dataset for restaurants, dishes, reviews, coupons
    ├── components/
    │   ├── Navbar.jsx            # Dark mode, location selector, search, wishlist & cart badges
    │   ├── Footer.jsx            # Value proposition badges, quick links, newsletter
    │   ├── RestaurantCard.jsx    # Card with ratings, distance, delivery time, wishlist heart
    │   ├── FoodItemCard.jsx      # Dish card with veg/vegan badges, detail modal trigger
    │   ├── FoodDetailModal.jsx   # Dish modal with nutrition, ingredients, qty controller
    │   ├── AuthModal.jsx         # Sign in / Register modal
    │   ├── ReviewSection.jsx     # Customer reviews grid & review submission form
    │   ├── CategoryFilter.jsx    # Category pills slider
    │   └── Toast.jsx             # Notification alerts
    └── pages/
        ├── Home.jsx              # Hero, categories, promo banners, recommended, reviews
        ├── Restaurants.jsx       # Catalog, live search, veg & vegan filters, sorting
        ├── RestaurantDetail.jsx  # Menu header, category tabs, vegan filter, food cards
        ├── Cart.jsx              # Itemized list, address preview, coupon box, bill summary
        ├── Checkout.jsx          # Address chooser, delivery time slot, payment spinner
        ├── OrderSuccess.jsx      # Live order status timeline & summary
        ├── Profile.jsx           # Profile edit, Order History, Saved Addresses, Wishlist tab
        ├── Wishlist.jsx          # Saved favorite restaurants and dishes
        ├── About.jsx            # Brand story, stats, principles
        ├── Contact.jsx          # Contact form, support info, FAQ accordion
        └── NotFound.jsx         # 404 page
```

---

## ⚡ Installation & Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Navigate to `http://localhost:5173` in your web browser.

### 3. Build for Production
```bash
npm run build
```

---

## 🚀 Deployment Instructions

### Vercel Deployment
1. Connect your GitHub repository to Vercel.
2. Build command: `npm run build`
3. Output directory: `dist`

### Netlify Deployment
1. Connect your GitHub repository to Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`

---

## 🎟️ Available Test Promo Coupons

- `FRESH50`: 50% OFF up to $10 on orders above $20
- `FRESH20`: 20% OFF flat on orders above $15
- `FRESHFREE`: 100% OFF on Delivery Fee
