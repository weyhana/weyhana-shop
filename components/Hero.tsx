"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";

// Three.js ne tourne que dans le navigateur
const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });

const WORDS = ["CASQUES", "TÉLÉPHONES", "WEBCAMS", "ACCESSOIRES"];

export default function Hero({ total }: { total: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      <Hero3D />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs tracking-widest text-[var(--cyan)]">
            <span className="pulse-ring h-2 w-2 rounded-full bg-[var(--cyan)]" /> NOUVELLE GÉNÉRATION TECH
          </span>
          <h1 className="font-display mt-6 text-4xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
            Le futur
            <br />
            se branche <span className="neon-text">ici.</span>
          </h1>
          <p className="mt-6 h-8 font-display text-xl tracking-[0.3em] text-white/80">
            <span key={i} className="inline-block animate-[fadein_.6s_ease]">{WORDS[i]}</span>
          </p>
          <p className="mt-4 max-w-lg text-white/65">
            Commande en 30 secondes, sans compte. Tu paies uniquement quand le colis arrive entre tes mains.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#catalogue"
              className="btn-neon"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              Explorer le catalogue ↓
            </a>
            <Link href="/suivi" className="btn-ghost">📦 Suivre un colis</Link>
          </div>
          <div className="mt-10 flex gap-8 text-sm text-white/60">
            <div><p className="font-display text-2xl font-bold text-white">{total}</p>produits</div>
            <div><p className="font-display text-2xl font-bold text-white">0</p>compte requis</div>
            <div><p className="font-display text-2xl font-bold text-white">100%</p>paiement livraison</div>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
