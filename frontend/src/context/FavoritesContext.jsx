import { createContext, useContext, useEffect, useState } from "react";
import { FavoritesAPI } from "../api/api";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const { token } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loadingFavorites, setLoadingFavorites] = useState(false);

  useEffect(() => {
    if (!token) {
      setFavorites([]);
      return;
    }
    (async () => {
      try {
        setLoadingFavorites(true);
        const { data } = await FavoritesAPI.list();
        setFavorites(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingFavorites(false);
      }
    })();
  }, [token]);

  const isFavorite = (movieId) =>
    favorites.some((fav) => fav.movie.id === movieId);

  const addFavorite = async (movieId) => {
    const { data } = await FavoritesAPI.add(movieId);
    setFavorites((prev) => [...prev, data]);
  };

  const removeFavorite = async (favoriteId) => {
    await FavoritesAPI.remove(favoriteId);
    setFavorites((prev) => prev.filter((fav) => fav.id !== favoriteId));
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, loadingFavorites, isFavorite, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
