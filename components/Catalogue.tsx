"use client";

import { useEffect, useMemo, useState } from "react";
import { useProducts } from "@/lib/useProducts";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import Hero from "@/components/Hero";

export default function Catalogue() {
  const { products, loading, error } = useProducts();
  const { reconcile } = useCart();
  const [cat, setCat] = useState("Tous");
  const [q, setQ] = useState("");

  useEffect(() => {
    if (products.length) reconcile(products);
  }, [products, reconcile]);

  const cats = useMemo(() => {
    const set = new Set(products.map((p) => p.categorie?.trim()).filter(Boolean) as string[]);
    return ["Tous", ...Array.from(set).sort()];
  }, [products]);

  const shown = useMemo(
    () =>
      products.filter(
        (p) =>
          (cat === "Tous" || p.categorie?.trim() === cat) &&
          (q.trim() === "" || p.nom.toLowerCase().includes(q.trim().toLowerCase()))
      ),
    [products, cat, q]
  );

  return (
    <>
      <Hero total={products.length} />

      <div className="overflow-hidden border-y border-white/10 py-4 text-sm tracking-[0.3em] text-white/40">
        <div className="marquee">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["LIVRAISON RAPIDE", "PAIEMENT À LA LIVRAISON", "SANS COMPTE", "SUIVI EN DIRECT", "PRODUITS TECH"].map((t) => (
              <span key={`${k}-${t}`}>✦ {t}</span>
            ))
          )}
        </div>
      </div>

      <section id="catalogue" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-24">
        <Reveal>
          <h2 className="font-display text-3xl font-black sm:text-5xl">Le <span className="neon-text">catalogue</span></h2>
          <p className="mt-2 text-white/70">Mis à jour en direct : prix et stock toujours à jour.</p>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm transition ${cat === c ? "btn-neon !py-2" : "btn-ghost !py-2"}`}
            >
              {c}
            </button>
          ))}
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="🔍 Rechercher…"
            className="field ml-auto max-w-[14rem]"
          />
        </div>

        {loading && <p className="mt-16 text-center text-white/65">Chargement…</p>}
        {error && !loading && <p className="mt-16 text-center text-[var(--pink)]">Impossible de charger les produits : {error}</p>}
        {!loading && !error && shown.length === 0 && (
          <p className="mt-16 text-center text-white/65">Aucun produit trouvé.</p>
        )}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Reveal key={p.id_produit} delay={(i % 3) * 90}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
