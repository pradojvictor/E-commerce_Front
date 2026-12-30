import { createContext, useEffect, useState } from "react";

export const FavoritesContext = createContext({});

export function FavoritesContextProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const ls = typeof window !== "undefined" ? window.localStorage : null;

  useEffect(() => {
    if (ls && ls.getItem("favorites")) {
      setFavorites(JSON.parse(ls.getItem("favorites")));
    }
  }, []);

  useEffect(() => {
    if (favorites?.length > 0) {
      ls?.setItem("favorites", JSON.stringify(favorites));
    } else {
      ls?.removeItem("favorites");
    }
  }, [favorites]);

  function toggleFavorite(productId) {
    setFavorites((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });
  }

  function isFavorite(productId) {
    return favorites.includes(productId);
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}
