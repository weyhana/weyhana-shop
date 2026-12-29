"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { dateFr, fcfa } from "@/lib/format";
import type { Suivi } from "@/lib/types";

const FLOW = [
  { key: "en_preparation", label: "En préparation", icon: "📦" },
  { key: "expediee", label: "Expédiée", icon: "🚚" },
  { key: "en_transit", label: "En route", icon: "🛣️" },
  { key: "livree", label: "Livrée", icon: "🎉" },
];

function SuiviInner() {
  const params = useSearchParams();
  const [numero, setNumero] = useState(params.get("numero") ?? "");
  const [data, setData] = useState<Suivi | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const search = useCallback(async (n: string, silent = false) => {
    const v = n.trim().toUpperCase();
    if (!v) return;
    if (!silent) setBusy(true);
    try {
      setData(await api<Suivi>(`/api/boutique/suivi/${encodeURIComponent(v)}`));
      setError("");
    } catch (e) {
      if (!silent) { setData(null); setError(e instanceof Error ? e.message : "Erreur."); }
    } finally {
      if (!silent) setBusy(false);
    }
  }, []);

  // Numéro dans l'adresse, ou dernier numéro mémorisé
  useEffect(() => {
    let n = params.get("numero");
    if (!n) { try { n = localStorage.getItem("ws-last-tracking"); } catch {} }
    if (n) { setNumero(n); search(n); }
  }, [params, search]);

  // Rafraîchit tout seul toutes les 10 s
  useEffect(() => {
    if (!data) return;
    const t = setInterval(() => search(data.numeroSuivi, true), 10000);
    return () => clearInterval(t);
  }, [data, search]);

  const cancelled = data?.statut === "annulee";
  const idx = data ? FLOW.findIndex((s) => s.key === data.statut) : -1;

  return (
    <section className="mx-auto max-w-3xl px-6 pb-10 pt-32">
      <h1 className="font-display text-3xl font-black sm:text-4xl">Suivre <span className="neon-text">mon colis</span></h1>
      <form onSubmit={(e) => { e.preventDefault(); search(numero); }} className="mt-6 flex gap-3">
        <input className="field font-display tracking-widest" placeholder="WS-XXXXXXXX" value={numero} onChange={(e) => setNumero(e.target.value)} maxLength={30} />
        <button className="btn-neon" disabled={busy}>{busy ? "…" : "Suivre"}</button>
      </form>
      {error && <p className="mt-4 rounded-xl bg-[var(--pink)]/15 p-3 text-sm text-[var(--pink)]">{error}</p>}

      {data && (
        <div className="mt-8 space-y-6">
          <div className="glass rounded-3xl p-6">
            {cancelled ? (
              <p className="text-center text-xl text-[var(--pink)]">❌ Commande annulée</p>
            ) : (
              <div className="relative flex justify-between">
                <div className="absolute left-[12%] right-[12%] top-6 h-1 rounded bg-white/10" />
                <div
                  className="absolute left-[12%] top-6 h-1 rounded bg-gradient-to-r from-[var(--cyan)] to-[var(--pink)] transition-all duration-1000"
                  style={{ width: `${Math.max(0, idx) * (76 / (FLOW.length - 1))}%` }}
                />
                {FLOW.map((s, i) => (
                  <div key={s.key} className="relative z-10 w-1/4 text-center">
                    <div className={`mx-auto grid h-12 w-12 place-items-center rounded-full text-xl ${i <= idx ? "bg-[var(--cyan)]/20 ring-2 ring-[var(--cyan)]" : "bg-white/5"} ${i === idx ? "pulse-ring" : ""}`}>{s.icon}</div>
                    <p className={`mt-2 text-xs ${i <= idx ? "text-white" : "text-white/40"}`}>{s.label}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-6 grid gap-3 text-sm text-white/70 sm:grid-cols-3">
              <p>N° <b className="text-[var(--cyan)]">{data.numeroSuivi}</b></p>
              <p>Livraison prévue : <b className="text-white">{dateFr(data.datePrevue)}</b></p>
              <p>À payer : <b className="text-white">{fcfa(data.total)}</b></p>
            </div>
          </div>

          <div className="glass rounded-3xl p-6">
            <h2 className="font-display font-bold">Articles</h2>
            <ul className="mt-3 space-y-1 text-sm text-white/75">
              {data.lignes.map((l, i) => <li key={i}>{l.Quantite} × {l.Produit}</li>)}
            </ul>
          </div>

          <div className="glass rounded-3xl p-6">
            <h2 className="font-display font-bold">Historique</h2>
            <ol className="mt-4 space-y-4 border-l border-white/15 pl-5">
              {[...data.etapes].reverse().map((e, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--cyan)]" />
                  <p className="text-sm font-semibold">{FLOW.find((s) => s.key === e.Statut)?.label ?? (e.Statut === "annulee" ? "Annulée" : e.Statut)}</p>
                  {e.Commentaire && <p className="text-sm text-white/70">{e.Commentaire}</p>}
                  <p className="text-xs text-white/40">{dateFr(e.DateEtape, true)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}

export default function SuiviPage() {
  return (
    <Suspense fallback={null}>
      <SuiviInner />
    </Suspense>
  );
}
