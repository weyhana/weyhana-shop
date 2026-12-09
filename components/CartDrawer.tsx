"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { fcfa } from "@/lib/format";

export default function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total } = useCart();
  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        className={`glass fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"}`}
        style={{ background: "rgba(30,22,96,.96)" }}
      >
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <h2 className="font-display text-lg font-bold">Ton panier</h2>
          <button onClick={() => setOpen(false)} className="text-2xl text-white/60 hover:text-white" aria-label="Fermer">✕</button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {items.length === 0 && (
            <div className="mt-20 text-center text-white/65">
              <div className="floaty text-6xl">🛸</div>
              <p className="mt-4">Ton panier est vide.</p>
            </div>
          )}
          {items.map((i) => (
            <div key={i.id} className="glass flex gap-3 rounded-2xl p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {i.image ? <img src={i.image} alt={i.nom} className="h-20 w-20 rounded-xl object-cover" /> : <div className="grid h-20 w-20 place-items-center rounded-xl bg-white/5 text-3xl">🎧</div>}
              <div className="flex-1">
                <p className="font-semibold leading-tight">{i.nom}</p>
                <p className="text-sm text-[var(--cyan)]">{fcfa(i.prix)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => setQty(i.id, i.qty - 1)} className="btn-ghost !h-8 !w-8 !p-0">−</button>
                  <span className="w-6 text-center">{i.qty}</span>
                  <button onClick={() => setQty(i.id, i.qty + 1)} className="btn-ghost !h-8 !w-8 !p-0">+</button>
                  <button onClick={() => remove(i.id)} className="ml-auto text-sm text-[var(--pink)] hover:underline">Retirer</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3 border-t border-white/10 p-5">
          <div className="flex justify-between text-lg">
            <span className="text-white/70">Total</span>
            <span className="font-display font-bold neon-text">{fcfa(total)}</span>
          </div>
          <p className="text-xs text-white/65">Paiement à la livraison. Aucun compte nécessaire.</p>
          <Link
            href="/commande"
            onClick={() => setOpen(false)}
            className={`btn-neon w-full ${items.length === 0 ? "pointer-events-none opacity-40" : ""}`}
          >
            Commander →
          </Link>
        </div>
      </aside>
    </>
  );
}
