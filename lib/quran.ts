import "server-only";

export type Verse = { key: string; ar: string; tr?: string; tn?: string };

const ENV = process.env.QF_ENV === "production" ? "production" : "prelive";
const TOKEN_URL =
  ENV === "production"
    ? "https://oauth2.quran.foundation/oauth2/token"
    : "https://prelive-oauth2.quran.foundation/oauth2/token";
const API =
  (ENV === "production" ? "https://apis.quran.foundation" : "https://apis-prelive.quran.foundation") +
  "/content/api/v4";

let cached: { token: string; exp: number } | null = null;

async function getToken(): Promise<string | null> {
  const id = process.env.QF_CLIENT_ID;
  const secret = process.env.QF_CLIENT_SECRET;
  if (!id || !secret) return null;
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;
  try {
    const res = await fetch(TOKEN_URL, {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ grant_type: "client_credentials", scope: "content.quran.read" }),
    });
    if (!res.ok) {
      console.warn(`[quran] token request failed: ${res.status}`);
      return null;
    }
    const j = (await res.json()) as { access_token: string; expires_in?: number };
    cached = { token: j.access_token, exp: Date.now() + (j.expires_in ?? 3600) * 1000 };
    return cached.token;
  } catch (e) {
    console.warn("[quran] token request error", e);
    return null;
  }
}

/** "19:56-57" -> ["19:56","19:57"]; capped so a long range never floods the page. */
export function expandRef(ref: string, max = 12): string[] {
  const m = /^(\d+):(\d+)(?:-(\d+))?$/.exec(ref);
  if (!m) return [];
  const [, s, a, b] = m;
  const end = Math.min(Number(b ?? a), Number(a) + max - 1);
  const out: string[] = [];
  for (let i = Number(a); i <= end; i++) out.push(`${s}:${i}`);
  return out;
}

const stripTags = (t: string) => t.replace(/<sup[^>]*>.*?<\/sup>/g, "").replace(/<[^>]+>/g, "").trim();

async function getVerse(key: string, token: string): Promise<Verse | null> {
  const tid = process.env.QF_TRANSLATION_ID;
  const url = `${API}/verses/by_key/${key}?fields=text_uthmani${tid ? `&translations=${tid}&translation_fields=resource_name` : ""}`;
  try {
    const res = await fetch(url, {
      headers: { "x-auth-token": token, "x-client-id": process.env.QF_CLIENT_ID! },
      next: { revalidate: 60 * 60 * 24 },
    });
    if (!res.ok) return null;
    const { verse } = (await res.json()) as {
      verse?: { text_uthmani?: string; translations?: { text: string; resource_name?: string }[] };
    };
    if (!verse?.text_uthmani) return null;
    const tr = verse.translations?.[0]?.text;
    return { key, ar: verse.text_uthmani, tr: tr ? stripTags(tr) : undefined, tn: verse.translations?.[0]?.resource_name };
  } catch {
    return null;
  }
}

/** Fetch every verse for the given refs. Missing verses are simply left out; the page falls back to links. */
export async function getVerses(refs: string[]): Promise<Record<string, Verse[]>> {
  const out: Record<string, Verse[]> = {};
  const token = await getToken();
  if (!token) return out;
  await Promise.all(
    refs.map(async (ref) => {
      const got = await Promise.all(expandRef(ref).map((k) => getVerse(k, token)));
      const ok = got.filter((v): v is Verse => !!v);
      if (ok.length) out[ref] = ok;
    }),
  );
  return out;
}
