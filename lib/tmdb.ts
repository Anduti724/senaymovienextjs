export const TIMEOUT = Number(process.env.TMDB_TIMEOUT) || 10000;
const BASE =process.env.TMDB_BASE;
const BEARER = process.env.TMDB_BEARER;

if (!BEARER) {
  // warn in server logs; routes will still handle missing key gracefully
  console.warn("TMDB_BEARER environment variable is not set");
}

async function tmdbGet(path: string) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);

  try {
    const res = await fetch(`${BASE}${path}`, {
      method: "GET",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${BEARER}`,
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const text = await res.text();
      const err = new Error(`TMDB error ${res.status}: ${text}`);
      // @ts-ignore add status property for downstream handling
      (err as any).status = res.status;
      throw err;
    }

    return res.json();
  } catch (err) {
    throw err;
  }
}

export { tmdbGet };
