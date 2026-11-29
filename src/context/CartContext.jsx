// ============================================
// CartContext.jsx
// Holds the shopping cart and everything we can do with it.
// The cart is saved in LocalStorage, so it survives page refresh.
// ============================================

import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useToast } from "./ToastContext";
import { DELIVERY_CHARGE, FREE_DELIVERY_ABOVE } from "../data/foodData";

const CartContext = createContext();

export function CartProvider({ children }) {
  // Our custom hook from Step 2: works like useState but also saves.
  // "foodie_cart" is the LocalStorage key. [] means an empty cart at first.
  const [cart, setCart] = useLocalStorage("foodie_cart", []);

  // useContext (via useToast): we need showToast from ToastContext
  const { showToast } = useToast();

  // ---------- ADD TO CART ----------
  // "food" is a food object from foodData.js.
  // "quantity" defaults to 1 if not provided.
  function addToCart(food, quantity = 1) {
    // find() returns the first matching item, or undefined
    const existingItem = cart.find((item) => item.id === food.id);

    if (existingItem) {
      // Already in cart: increase its quantity.
      // map() builds a NEW array; only the matching item is changed.
      // { ...item, quantity: ... } copies the item and overrides quantity.
      setCart(
        cart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      // Not in cart yet: add a new item with only the fields we need
      setCart([
        ...cart,
        {
          id: food.id,
          name: food.name,
          price: food.price,
          image: food.image,
          category: food.category,
          quantity: quantity,
        },
      ]);
    }

    showToast(`${food.name} added to cart 🛒`, "success");
  }

  // ---------- INCREASE QUANTITY ----------
  function increaseQuantity(id) {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  // ---------- DECREASE QUANTITY ----------
  // The quantity never goes below 1. To delete an item, the user
  // clicks the Remove button (removeFromCart).
  function decreaseQuantity(id) {
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  // ---------- REMOVE ITEM ----------
  // filter() keeps every item except the one with this id
  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
    showToast("Item removed from cart", "info");
  }

  // ---------- CLEAR CART ----------
  // Used after an order is placed. No toast here.
  function clearCart() {
    setCart([]);
  }

  // ---------- CALCULATED VALUES ----------
  // reduce() walks through the array and combines it into ONE value.
  // "total" is the running sum, it starts at 0.

  // Total number of items (for the Navbar badge)
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Price of all food before delivery
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Delivery rules:
  //  - empty cart        -> ₹0
  //  - subtotal ≥ ₹500   -> free delivery
  //  - otherwise         -> ₹40
  let deliveryCharge = DELIVERY_CHARGE;
  if (subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE) {
    deliveryCharge = 0;
  }

  // Final amount the customer pays
  const grandTotal = subtotal + deliveryCharge;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        deliveryCharge,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- Keep the context hook beside its provider.
export function useCart() {
  return useContext(CartContext);
}