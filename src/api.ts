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
    if (!data) {
      // Got a reply, but not from our API: the site is being served without its Node server
      // (e.g. deployed as a static site, or `vite` running without `npm run dev`).
      console.error(`[New Brighter Smiles] /api/${path} returned HTTP ${res.status} without JSON. The booking/contact server is not running behind this site. ` +
        'Deploy it as a Web Service (Render: New → Blueprint), or run `npm run dev` locally. See README → Deploying on Render.');
      return { ok: false, error: NETWORK_ERROR };
    }
    return data as ApiResult<T>;
  } catch {
    return { ok: false, error: NETWORK_ERROR };
  }
}
