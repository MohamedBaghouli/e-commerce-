import { createContext, useContext, useState, useCallback } from "react";
import { authApi } from "../api/client";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [] });

  const fetchCart = useCallback(async () => {
    try {
      const { data } = await authApi.get("/cart");
      setCart(data);
    } catch {
      setCart({ items: [] });
    }
  }, []);

  const addItem = async (product_id, variant_sku, qty = 1) => {
    await authApi.post("/cart/items", { product_id, variant_sku, qty });
    await fetchCart();
  };

  const updateQty = async (variant_sku, qty) => {
    await authApi.patch(`/cart/items/${variant_sku}`, { qty });
    await fetchCart();
  };

  const removeItem = async (variant_sku) => {
    await authApi.delete(`/cart/items/${variant_sku}`);
    await fetchCart();
  };

  return (
    <CartContext.Provider
      value={{ cart, fetchCart, addItem, updateQty, removeItem }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
