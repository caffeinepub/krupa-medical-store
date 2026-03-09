import type React from "react";
import { createContext, useCallback, useContext, useState } from "react";
import type { Medicine } from "../backend.d";

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (medicine: Medicine) => void;
  removeItem: (medicineId: bigint) => void;
  updateQuantity: (medicineId: bigint, quantity: number) => void;
  clearCart: () => void;
  totalCount: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((medicine: Medicine) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.medicine.id === medicine.id);
      if (existing) {
        return prev.map((i) =>
          i.medicine.id === medicine.id
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        );
      }
      return [...prev, { medicine, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((medicineId: bigint) => {
    setItems((prev) => prev.filter((i) => i.medicine.id !== medicineId));
  }, []);

  const updateQuantity = useCallback((medicineId: bigint, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.medicine.id !== medicineId));
    } else {
      setItems((prev) =>
        prev.map((i) =>
          i.medicine.id === medicineId ? { ...i, quantity } : i,
        ),
      );
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce(
    (sum, i) => sum + i.medicine.price * i.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalCount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
