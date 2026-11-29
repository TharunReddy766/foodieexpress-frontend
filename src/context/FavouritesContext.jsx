// ============================================
// FavouritesContext.jsx
// Stores the IDs of foods the user marked with a ❤️
// ============================================

import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useToast } from "./ToastContext";

const FavouritesContext = createContext();

export function FavouritesProvider({ children }) {
  // Example saved value: [1, 9, 17]
  const [favourites, setFavourites] = useLocalStorage("foodie_favourites", []);
  const { showToast } = useToast();

  // Returns true if this food id is in the favourites list.
  // includes() checks whether an array contains a value.
  function isFavourite(id) {
    return favourites.includes(id);
  }

  // Adds the food if it is not a favourite, removes it if it is.
  function toggleFavourite(food) {
    if (favourites.includes(food.id)) {
      // Remove: keep all ids except this one
      setFavourites(favourites.filter((id) => id !== food.id));
      showToast(`${food.name} removed from favourites`, "info");
    } else {
      // Add: copy the array and append the new id
      setFavourites([...favourites, food.id]);
      showToast(`${food.name} added to favourites ❤️`, "success");
    }
  }

  return (
    <FavouritesContext.Provider
      value={{ favourites, isFavourite, toggleFavourite }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- Keep the context hook beside its provider.
export function useFavourites() {
  return useContext(FavouritesContext);
}