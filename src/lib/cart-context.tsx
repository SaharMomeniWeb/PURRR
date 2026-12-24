import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { toast } from "sonner";
import { heroImage, type Product } from "@/lib/products";
import type { CartItem, StackTier } from "@/lib/cart";
import { addProductLine, addStackLine, normalizeQuantity, removeLine, updateLineQuantity } from "@/lib/cart-actions";

interface CartContextValue {
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  giftNoteEnabled: boolean;
  setGiftNoteEnabled: (enabled: boolean) => void;
  giftNote: string;
  setGiftNote: (note: string) => void;
  addProduct: (product: Product, length: string, quantity?: number) => void;
  addStack: (tiers: StackTier[]) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Holds the bag above the router outlet so every route shares one cart.
 * State is in memory only (a full page reload still starts an empty bag, as before).
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [giftNoteEnabled, setGiftNoteEnabled] = useState(false);
  const [giftNote, setGiftNote] = useState("");

  // Don't carry an open bag or checkout dialog over to a different page. Adjusting state
  // while rendering (instead of in an effect) closes them in the same pass as the route change.
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setCartOpen(false);
    setCheckoutOpen(false);
  }

  const addProduct = useCallback((product: Product, length: string, quantity = 1) => {
    const amount = normalizeQuantity(quantity);
    setCart((current) => addProductLine(current, product, length, amount));
    toast.success("Added to your bag", { description: `${product.name} · ${length}${amount > 1 ? ` × ${amount}` : ""}` });
    setCartOpen(true);
  }, []);

  const addStack = useCallback((tiers: StackTier[]) => {
    setCart((current) => addStackLine(current, tiers, heroImage));
    toast.success("Your custom stack is in the bag", { description: `${tiers.length} pieces · 15% saved` });
    setCartOpen(true);
  }, []);

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((current) => updateLineQuantity(current, key, delta));
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((current) => removeLine(current, key));
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      cartOpen,
      setCartOpen,
      checkoutOpen,
      setCheckoutOpen,
      giftNoteEnabled,
      setGiftNoteEnabled,
      giftNote,
      setGiftNote,
      addProduct,
      addStack,
      updateQuantity,
      removeItem,
    }),
    [cart, cartOpen, checkoutOpen, giftNoteEnabled, giftNote, addProduct, addStack, updateQuantity, removeItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>.");
  return context;
}
