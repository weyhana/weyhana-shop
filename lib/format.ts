export function fcfa(value: number | string): string {
  const n = Number(value);
  return new Intl.NumberFormat("fr-FR").format(Number.isFinite(n) ? n : 0) + " FCFA";
}

export function dateFr(value?: string | null, withTime = false): string {
  if (!value) return "—";
  const d = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00`) : new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return withTime
    ? d.toLocaleString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" });
}
