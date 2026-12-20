import { useCallback, useMemo } from "react";
import { CartContext } from "./cart-context.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

export function CartProvider({ children }) {
  // Cart stays in localStorage
  const [cart, setCart] = useLocalStorage("campuseats-cart", []);

  // Add item or increase quantity
  const addToCart = useCallback(
    (item) => {
      setCart((previousCart) => {
        const existingLine = previousCart.find(
          (line) => line.item.id === item.id,
        );

        if (existingLine) {
          return previousCart.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
          );
        }

        return [...previousCart, { item, qty: 1 }];
      });
    },
    [setCart],
  );

  // Change item quantity
  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((previousCart) =>
        previousCart
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      );
    },
    [setCart],
  );

  // Remove item from cart
  const removeFromCart = useCallback(
    (itemId) => {
      setCart((previousCart) =>
        previousCart.filter((line) => line.item.id !== itemId),
      );
    },
    [setCart],
  );

  // Clear cart after successful order
  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  // Calculate cart values and memoize context value
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0);

    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0,
    );

    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
    };
  }, [cart, addToCart, changeQty, removeFromCart, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
