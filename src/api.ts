// Tiny client for the site's own API (same origin in production, proxied by Vite in development).
export type ApiResult<T> = ({ ok: true } & T) | { ok: false; error: string; code?: string };

const NETWORK_ERROR = 'We couldn’t reach our booking system. Check your connection and try again, or call us on (415) 555-0142.';

export async function api<T>(path: string, body?: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch('/api/' + path, body === undefined ? undefined : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    if (!data) return { ok: false, error: NETWORK_ERROR };
    return data as ApiResult<T>;
  } catch {
    return { ok: false, error: NETWORK_ERROR };
  }
}
