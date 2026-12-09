export async function api<T = unknown>(path: string, json?: unknown): Promise<T> {
  const res = await fetch(path, {
    method: json === undefined ? "GET" : "POST",
    cache: "no-store",
    headers: json === undefined ? undefined : { "Content-Type": "application/json" },
    body: json === undefined ? undefined : JSON.stringify(json),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { message?: string }).message ?? "Une erreur est survenue.");
  return data as T;
}
