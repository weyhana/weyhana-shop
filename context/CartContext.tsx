"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, Product } from "@/lib/types";

type CartState = {
  items: CartItem[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (p: Product, qty?: number) => boolean;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
  reconcile: (products: Product[]) => void;
};

const KEY = "ws-cart-v1";
const MAX_QTY = 10;
const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  // Lecture du panier sauvegardé (après le premier affichage, pour éviter un décalage serveur/navigateur)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  const add = useCallback((p: Product, qty = 1) => {
    let accepted = true;
    setItems((prev) => {
      const existing = prev.find((i) => i.id === p.id_produit);
      const wanted = (existing?.qty ?? 0) + qty;
      const max = Math.min(p.stock, MAX_QTY);
      if (p.stock <= 0) {
        accepted = false;
        return prev;
      }
      if (wanted > max) accepted = false;
      const finalQty = Math.min(wanted, max);
      if (existing) return prev.map((i) => (i.id === p.id_produit ? { ...i, qty: finalQty, stock: p.stock } : i));
      return [
        ...prev,
        { id: p.id_produit, nom: p.nom, prix: p.prix, image: p.image_url, categorie: p.categorie, qty: finalQty, stock: p.stock },
      ];
    });
    return accepted;
  }, []);

  const setQty = useCallback((id: number, qty: number) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(i.stock, MAX_QTY, Math.floor(qty) || 1)) } : i))
    );
  }, []);

  const remove = useCallback((id: number) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  // Aligne le panier sur le catalogue réel : produit retiré, prix changé, stock réduit
  const reconcile = useCallback((products: Product[]) => {
    setItems((prev) => {
      const byId = new Map(products.map((p) => [p.id_produit, p]));
      const next = prev
        .filter((i) => byId.has(i.id) && (byId.get(i.id)?.stock ?? 0) > 0)
        .map((i) => {
          const p = byId.get(i.id)!;
          return { ...i, nom: p.nom, prix: p.prix, image: p.image_url, stock: p.stock, qty: Math.min(i.qty, p.stock, MAX_QTY) };
        });
      const same = JSON.stringify(next) === JSON.stringify(prev);
      return same ? prev : next;
    });
  }, []);

  const value = useMemo<CartState>(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      total: items.reduce((s, i) => s + i.prix * i.qty, 0),
      open,
      setOpen,
      add,
      setQty,
      remove,
      clear,
      reconcile,
    }),
    [items, open, add, setQty, remove, clear, reconcile]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
}
