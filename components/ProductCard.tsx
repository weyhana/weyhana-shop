"use client";

import { useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { fcfa } from "@/lib/format";
import type { Product } from "@/lib/types";
import ProductArt, { artKind } from "@/components/ProductArt";

export default function ProductCard({ p }: { p: Product }) {
  const { add, setOpen } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  const [flash, setFlash] = useState("");
  const [imgFailed, setImgFailed] = useState(false);
  const out = p.stock <= 0;
  const kind = artKind(p.categorie, p.nom);
  const showImg = !!p.image_url && !imgFailed;

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 16}deg) rotateX(${(0.5 - y) * 16}deg) scale(1.03)`;
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const onAdd = () => {
    const ok = add(p, 1);
    setFlash(ok ? "Ajouté ✓" : "Stock max atteint");
    setTimeout(() => setFlash(""), 1400);
    if (ok) setOpen(true);
  };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="tilt glass group relative overflow-hidden rounded-3xl">
      <div className="tilt-glare" />
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#4a37c9] via-[#2f3fb5] to-[#1f6fd1]">
        <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[var(--pink)]/40 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[var(--cyan)]/40 blur-3xl" />
        {showImg ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.image_url!}
            alt={p.nom}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="relative h-full w-full object-contain p-6 drop-shadow-[0_12px_20px_rgba(0,0,0,.35)] transition duration-700 group-hover:scale-110"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <ProductArt kind={kind} className="floaty relative h-full w-full p-6 transition duration-700 group-hover:scale-110" />
        )}
        {p.categorie && (
          <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs text-white">{p.categorie}</span>
        )}
        {out && <div className="absolute inset-0 grid place-items-center bg-black/70 font-display text-lg text-[var(--pink)]">RUPTURE</div>}
        {!out && p.stock <= 5 && (
          <span className="absolute right-3 top-3 rounded-full bg-[var(--pink)] px-3 py-1 text-xs font-bold">Plus que {p.stock} !</span>
        )}
      </div>
      <div className="space-y-2 p-5" style={{ transform: "translateZ(30px)" }}>
        <h3 className="text-lg font-semibold leading-tight">{p.nom}</h3>
        {p.description && <p className="line-clamp-2 text-sm text-white/70">{p.description}</p>}
        <div className="flex items-center justify-between pt-2">
          <span className="font-display text-xl font-bold neon-text">{fcfa(p.prix)}</span>
          <button onClick={onAdd} disabled={out} className="btn-neon !px-4 !py-2 text-sm">
            {flash || (out ? "Indisponible" : "+ Panier")}
          </button>
        </div>
      </div>
    </div>
  );
}
