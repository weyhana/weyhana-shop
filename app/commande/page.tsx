"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { api } from "@/lib/api";
import { fcfa } from "@/lib/format";
import type { Product } from "@/lib/types";
import Confetti from "@/components/Confetti";

export default function CommandePage() {
  const { items, total, clear, reconcile } = useCart();
  const [form, setForm] = useState({ prenom: "", nom: "", telephone: "", email: "", ville: "", adresse: "", notes: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ numeroSuivi: string; total: number } | null>(null);
  const [copied, setCopied] = useState(false);

  // Vérifie le panier avec le catalogue réel avant de commander
  useEffect(() => {
    api<Product[]>("/api/boutique/produits")
      .then((d) => reconcile(d.map((p) => ({ ...p, prix: Number(p.prix) }))))
      .catch(() => {});
  }, [reconcile]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError("");
    setBusy(true);
    try {
      const res = await api<{ numeroSuivi: string; total: number }>("/api/boutique/commandes", {
        client: { prenom: form.prenom, nom: form.nom, telephone: form.telephone, email: form.email, ville: form.ville },
        lignes: items.map((i) => ({ id_produit: i.id, quantite: i.qty })),
        livraison: { adresse: form.adresse, notes: form.notes },
      });
      try { localStorage.setItem("ws-last-tracking", res.numeroSuivi); } catch {}
      clear();
      setDone(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <section className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 pt-24 text-center">
        <Confetti />
        <div className="floaty text-7xl">🚀</div>
        <h1 className="font-display mt-6 text-3xl font-black sm:text-4xl">Commande <span className="neon-text">confirmée !</span></h1>
        <p className="mt-3 text-white/65">Tu paieras {fcfa(done.total)} à la livraison. Garde précieusement ton numéro de suivi :</p>
        <button
          onClick={() => { navigator.clipboard?.writeText(done.numeroSuivi); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
          className="glass font-display mt-6 rounded-2xl px-8 py-4 text-2xl tracking-widest text-[var(--cyan)] transition hover:scale-105"
        >
          {done.numeroSuivi}
        </button>
        <p className="mt-2 h-5 text-xs text-white/65">{copied ? "Copié ✓" : "Clique pour copier"}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={`/suivi?numero=${done.numeroSuivi}`} className="btn-neon">Suivre mon colis</Link>
          <Link href="/" className="btn-ghost">Continuer mes achats</Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="grid min-h-screen place-items-center px-6 text-center">
        <div>
          <div className="floaty text-6xl">🛸</div>
          <p className="mt-4 text-white/60">Ton panier est vide.</p>
          <Link href="/#catalogue" className="btn-neon mt-6">Voir le catalogue</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-6 pb-10 pt-32">
      <h1 className="font-display text-3xl font-black sm:text-4xl">Finaliser <span className="neon-text">la commande</span></h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required className="field" placeholder="Prénom *" value={form.prenom} onChange={set("prenom")} maxLength={100} />
            <input required className="field" placeholder="Nom *" value={form.nom} onChange={set("nom")} maxLength={100} />
          </div>
          <input required className="field" type="tel" placeholder="Téléphone * (ex : 77 12 34 56)" value={form.telephone} onChange={set("telephone")} maxLength={20} />
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="field" type="email" placeholder="Email (facultatif)" value={form.email} onChange={set("email")} maxLength={150} />
            <input className="field" placeholder="Ville" value={form.ville} onChange={set("ville")} maxLength={100} />
          </div>
          <input required className="field" placeholder="Adresse de livraison * (quartier, rue, repère)" value={form.adresse} onChange={set("adresse")} maxLength={255} />
          <textarea className="field" rows={3} placeholder="Instructions pour le livreur (facultatif)" value={form.notes} onChange={set("notes")} maxLength={500} />
          {error && <p className="rounded-xl bg-[var(--pink)]/15 p-3 text-sm text-[var(--pink)]">{error}</p>}
          <button className="btn-neon w-full" disabled={busy}>{busy ? "Envoi…" : `Confirmer · ${fcfa(total)}`}</button>
          <p className="text-center text-xs text-white/60">💵 Paiement en espèces à la livraison. Aucun compte requis.</p>
        </form>

        <aside className="glass h-fit space-y-3 rounded-3xl p-6">
          <h2 className="font-display text-lg font-bold">Récapitulatif</h2>
          {items.map((i) => (
            <div key={i.id} className="flex justify-between gap-3 text-sm">
              <span className="text-white/75">{i.qty} × {i.nom}</span>
              <span>{fcfa(i.prix * i.qty)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-white/10 pt-3 text-lg">
            <span>Total</span>
            <span className="font-display font-bold neon-text">{fcfa(total)}</span>
          </div>
          <p className="text-xs text-white/60">Le total final est recalculé par le serveur avec les prix en vigueur.</p>
        </aside>
      </div>
    </section>
  );
}
