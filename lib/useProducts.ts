"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";

// Catalogue en direct : rechargé toutes les 15 s et au retour sur l'onglet.
// Un produit ajouté, modifié ou retiré dans boutique-next apparaît ici tout seul.
export function useProducts(intervalMs = 15000) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api<Product[]>("/api/boutique/produits");
      setProducts(data.map((p) => ({ ...p, prix: Number(p.prix) })));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur de chargement.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, intervalMs);
    const onFocus = () => load();
    window.addEventListener("focus", onFocus);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [load, intervalMs]);

  return { products, loading, error };
}
