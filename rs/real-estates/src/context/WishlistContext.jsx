import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { addToWishlist, getWishlist, removeFromWishlist } from '../api/userApi';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setItems([]);
      return undefined;
    }
    const controller = new AbortController();
    setLoading(true);
    getWishlist(controller.signal)
      .then((response) => setItems(response.data ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [isAuthenticated]);

  const ids = useMemo(() => new Set(items.map((property) => property._id)), [items]);

  /** Optimistic toggle. Rolls back and rethrows if the API call fails. */
  const toggle = useCallback(
    async (property) => {
      const wished = ids.has(property._id);
      setItems((prev) => (wished ? prev.filter((p) => p._id !== property._id) : [property, ...prev]));
      try {
        if (wished) await removeFromWishlist(property._id);
        else await addToWishlist(property._id);
      } catch (error) {
        setItems((prev) => (wished ? [property, ...prev] : prev.filter((p) => p._id !== property._id)));
        throw error;
      }
    },
    [ids],
  );

  const value = useMemo(() => ({ items, ids, loading, toggle }), [items, ids, loading, toggle]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return context;
}
