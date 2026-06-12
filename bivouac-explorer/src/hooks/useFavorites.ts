import { useEffect, useMemo, useState } from "react";

type FavoriteType = "trail" | "bivouac";

interface FavoriteItem {
  id: string;
  type: FavoriteType;
}

const STORAGE_KEY = "bivouac-explorer-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string, type: FavoriteType) => {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === id && item.type === type);
      if (exists) {
        return current.filter((item) => !(item.id === id && item.type === type));
      }
      return [...current, { id, type }];
    });
  };

  const isFavorite = (id: string, type: FavoriteType) => {
    return favorites.some((item) => item.id === id && item.type === type);
  };

  const favoriteIds = useMemo(() => favorites, [favorites]);

  return { favorites: favoriteIds, toggleFavorite, isFavorite };
}
