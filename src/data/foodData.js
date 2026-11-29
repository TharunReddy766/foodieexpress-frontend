// ============================================
// foodData.js - All static data for FoodieExpress
// There is no backend, so these arrays act as our database.
// ============================================

// Helper function: builds a full Unsplash image URL from a photo ID.
// This avoids repeating the long query string for every image.
// w=600 -> image width, q=80 -> quality, fit=crop -> crop to fit
const img = (photoId) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=600&q=80`;

// ---------- 1. CATEGORIES ----------
// "name" must exactly match the "category" field of food items below,
// because we will filter food items by comparing these two values.
export const categories = [
  { id: 1, name: "Pizza", icon: "🍕", image: img("photo-1513104890138-7c749659a591") },
  { id: 2, name: "Burgers", icon: "🍔", image: img("photo-1568901346375-23c9450c58cd") },
  { id: 3, name: "Biryani", icon: "🍛", image: img("photo-1563379091339-03b21ab4a4f8") },
  { id: 4, name: "Chinese", icon: "🥡", image: img("photo-1585032226651-759b368d7246") },
  { id: 5, name: "Desserts", icon: "🍰", image: img("photo-1551024601-bec78aea704b") },
];

// ---------- 2. FOOD ITEMS ----------
// Fields:
//   id          -> unique number (used in URLs like /food/3)
//   name        -> food name
//   category    -> one of the category names above
//   price       -> price in rupees (number, not string, so we can calculate)
//   rating      -> out of 5
//   description -> shown on the details page
//   image       -> picture URL
//   veg         -> true = vegetarian, false = non-vegetarian
//   popular     -> true = shown in the "Popular Food Items" section on Home
export const foodItems = [
  // ----- Pizza -----
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    rating: 4.5,
    description:
      "Classic hand-tossed pizza topped with fresh tomato sauce, creamy mozzarella cheese and fragrant basil leaves.",
    image: img("photo-1574071318508-1cdbab80d002"),
    veg: true,
    popular: true,
  },
  {
    id: 2,
    name: "Pepperoni Feast",
    category: "Pizza",
    price: 399,
    rating: 4.7,
    description:
      "Loaded with spicy pepperoni slices, double mozzarella and our signature tangy tomato sauce on a crispy crust.",
    image: img("photo-1604382354936-07c5d9983bd3"),
    veg: false,
    popular: true,
  },
  {
    id: 3,
    name: "Farmhouse Veg Pizza",
    category: "Pizza",
    price: 349,
    rating: 4.4,
    description:
      "A garden-fresh pizza with capsicum, onions, mushrooms, sweet corn and olives under a blanket of melted cheese.",
    image: img("photo-1565299624946-b28f40a0ae38"),
    veg: true,
    popular: false,
  },
  {
    id: 4,
    name: "BBQ Chicken Pizza",
    category: "Pizza",
    price: 429,
    rating: 4.6,
    description:
      "Smoky barbecue sauce, juicy grilled chicken chunks, red onions and a generous layer of mozzarella.",
    image: img("photo-1513104890138-7c749659a591"),
    veg: false,
    popular: false,
  },

  // ----- Burgers -----
  {
    id: 5,
    name: "Classic Veg Burger",
    category: "Burgers",
    price: 129,
    rating: 4.2,
    description:
      "Crispy vegetable patty with fresh lettuce, tomato, onion and creamy mayo in a soft toasted bun.",
    image: img("photo-1568901346375-23c9450c58cd"),
    veg: true,
    popular: false,
  },
  {
    id: 6,
    name: "Cheese Burst Chicken Burger",
    category: "Burgers",
    price: 189,
    rating: 4.6,
    description:
      "Crunchy fried chicken fillet with a molten cheese centre, pickles and our special house sauce.",
    image: img("photo-1550547660-d9450f859349"),
    veg: false,
    popular: true,
  },
  {
    id: 7,
    name: "Double Decker Burger",
    category: "Burgers",
    price: 229,
    rating: 4.8,
    description:
      "Two juicy grilled patties stacked with cheddar, caramelised onions, crisp lettuce and smoky sauce.",
    image: img("photo-1553979459-d2229ba7433b"),
    veg: false,
    popular: true,
  },
  {
    id: 8,
    name: "Crispy Paneer Burger",
    category: "Burgers",
    price: 159,
    rating: 4.3,
    description:
      "Golden fried paneer slice with mint mayo, onions and fresh veggies, perfect for paneer lovers.",
    image: img("photo-1571091718767-18b5b1457add"),
    veg: true,
    popular: false,
  },

  // ----- Biryani -----
  {
    id: 9,
    name: "Hyderabadi Chicken Biryani",
    category: "Biryani",
    price: 299,
    rating: 4.9,
    description:
      "Authentic dum-cooked basmati rice layered with marinated chicken, saffron and aromatic spices. Served with raita.",
    image: img("photo-1563379091339-03b21ab4a4f8"),
    veg: false,
    popular: true,
  },
  {
    id: 10,
    name: "Veg Dum Biryani",
    category: "Biryani",
    price: 229,
    rating: 4.3,
    description:
      "Fragrant basmati rice slow-cooked with seasonal vegetables, fried onions, mint and whole spices.",
    image: img("photo-1589302168068-964664d93dc0"),
    veg: true,
    popular: false,
  },
  {
    id: 11,
    name: "Mutton Biryani",
    category: "Biryani",
    price: 399,
    rating: 4.8,
    description:
      "Tender mutton pieces slow-cooked with rice and royal spices until every grain is full of flavour.",
    image: img("photo-1631515243349-e0cb75fb8d3a"),
    veg: false,
    popular: false,
  },
  {
    id: 12,
    name: "Egg Biryani",
    category: "Biryani",
    price: 249,
    rating: 4.2,
    description:
      "Spiced boiled eggs nestled in layers of fluffy masala rice, garnished with coriander and fried onions.",
    image: img("photo-1589302168068-964664d93dc0"),
    veg: false,
    popular: false,
  },

  // ----- Chinese -----
  {
    id: 13,
    name: "Veg Hakka Noodles",
    category: "Chinese",
    price: 169,
    rating: 4.3,
    description:
      "Wok-tossed noodles with crunchy cabbage, carrot, capsicum and spring onions in a light soy glaze.",
    image: img("photo-1585032226651-759b368d7246"),
    veg: true,
    popular: false,
  },
  {
    id: 14,
    name: "Chicken Manchurian",
    category: "Chinese",
    price: 219,
    rating: 4.5,
    description:
      "Crispy chicken bites tossed in a tangy, spicy Manchurian sauce with garlic, ginger and green chillies.",
    image: img("photo-1555939594-58d7cb561ad1"),
    veg: false,
    popular: true,
  },
  {
    id: 15,
    name: "Veg Spring Rolls",
    category: "Chinese",
    price: 139,
    rating: 4.1,
    description:
      "Golden crispy rolls stuffed with seasoned vegetables, served with sweet chilli dipping sauce.",
    image: img("photo-1563245372-f21724e3856d"),
    veg: true,
    popular: false,
  },
  {
    id: 16,
    name: "Schezwan Fried Rice",
    category: "Chinese",
    price: 189,
    rating: 4.4,
    description:
      "Fiery Schezwan-style fried rice tossed with fresh vegetables and aromatic sauces on high heat.",
    image: img("photo-1569718212165-3a8278d5f624"),
    veg: true,
    popular: false,
  },

  // ----- Desserts -----
  {
    id: 17,
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 119,
    rating: 4.8,
    description:
      "Warm chocolate cake with a gooey molten centre. Best enjoyed with a scoop of vanilla ice cream.",
    image: img("photo-1578985545062-69928b1d9587"),
    veg: true,
    popular: true,
  },
  {
    id: 18,
    name: "Gulab Jamun",
    category: "Desserts",
    price: 89,
    rating: 4.6,
    description:
      "Soft, melt-in-the-mouth milk dumplings soaked in warm cardamom-scented sugar syrup.",
    image: img("photo-1551024601-bec78aea704b"),
    veg: true,
    popular: false,
  },
  {
    id: 19,
    name: "Vanilla Ice Cream Sundae",
    category: "Desserts",
    price: 149,
    rating: 4.4,
    description:
      "Creamy vanilla ice cream topped with chocolate sauce, crunchy nuts and a bright red cherry.",
    image: img("photo-1563805042-7684c019e1cb"),
    veg: true,
    popular: false,
  },
  {
    id: 20,
    name: "Classic Brownie",
    category: "Desserts",
    price: 109,
    rating: 4.5,
    description:
      "Dense, fudgy chocolate brownie with a crackly top and rich cocoa flavour.",
    image: img("photo-1488477181946-6428a0291777"),
    veg: true,
    popular: false,
  },
];

// ---------- 3. SPECIAL OFFERS ----------
// Shown as banner cards on the Home page.
export const offers = [
  {
    id: 1,
    title: "50% OFF on First Order",
    description: "Use code WELCOME50 on your first order above ₹299.",
    code: "WELCOME50",
    color: "orange", // used later to pick a card style
  },
  {
    id: 2,
    title: "Free Delivery Weekend",
    description: "Enjoy zero delivery charges on all orders this weekend.",
    code: "FREEDEL",
    color: "dark",
  },
  {
    id: 3,
    title: "Buy 1 Get 1 on Desserts",
    description: "Order any dessert and get another one absolutely free.",
    code: "SWEET2X",
    color: "orange",
  },
];

// ---------- 4. CUSTOMER REVIEWS ----------
// We show the first letter of the name as an avatar, so no photos are needed.
export const reviews = [
  {
    id: 1,
    name: "Ananya Reddy",
    rating: 5,
    comment:
      "The Hyderabadi biryani was hot, fragrant and delivered in just 25 minutes. Easily the best online order I've made!",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    rating: 4,
    comment:
      "Great variety and the website is super easy to use. The pepperoni pizza arrived fresh and cheesy.",
  },
  {
    id: 3,
    name: "Priya Nair",
    rating: 5,
    comment:
      "Loved the chocolate lava cake! Packaging was neat and the delivery partner was very polite.",
  },
];

// ---------- 5. DELIVERY SETTINGS ----------
// Used in the Cart page (Step 6).
// Orders at or above FREE_DELIVERY_ABOVE get free delivery.
export const DELIVERY_CHARGE = 40;
export const FREE_DELIVERY_ABOVE = 500;