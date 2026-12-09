"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (count === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 400);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all ${scrolled ? "py-2" : "py-4"}`}>
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3">
        <Link href="/" className="font-display text-lg font-black tracking-wider">
          <span className="neon-text">WEYHANA</span> <span className="text-white/80">SHOP</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-5">
          <Link href="/#catalogue" className="hidden text-sm text-white/70 transition hover:text-[var(--cyan)] sm:block">Catalogue</Link>
          <Link href="/suivi" className="text-sm text-white/70 transition hover:text-[var(--cyan)]">Suivre ma commande</Link>
          <button onClick={() => setOpen(true)} className="btn-ghost relative !px-4 !py-2" aria-label="Ouvrir le panier">
            🛒
            <span className={`rounded-full bg-[var(--pink)] px-2 text-xs font-bold text-white ${bump ? "pop" : ""}`}>{count}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
