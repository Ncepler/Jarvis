// Server-only read for the "Out in the world" gallery (components/sections/
// ClientSites.tsx). Same pattern as lib/d48.ts: a thin fetch against
// Supabase's REST API with the service role key, which bypasses the
// deny-by-default RLS on client_sites (0009_create_client_sites.sql) same as
// every other table in this app. Unlike /d48 (always fresh, behind a
// password) this backs the public homepage, so it's revalidated on a timer
// rather than fetched on every request — Noah adding a row by hand shows up
// within a few minutes, and the homepage keeps its performance budget
// (CLAUDE.md §9) instead of going fully dynamic.
import "server-only";

import { capturedImageUrl } from "./screenshot";

// What the client component actually needs to render a tile. `image` is
// resolved server-side (below) rather than in the component: a manual
// `screenshot_url` always wins over a generated capture (round 2, job 4),
// and building that URL needs lib/screenshot.ts, which is itself
// server-only — computing it here keeps that boundary out of the "use
// client" component, which just reads the plain string it's handed. `null`
// means genuinely no image; ClientSites.tsx hides that tile rather than
// rendering an empty one.
export type ClientSite = {
  id: string;
  name: string;
  url: string;
  build_type: "custom" | "style";
  style_name: string | null;
  description: string | null;
  image: { url: string; manual: boolean } | null;
  phone: string | null; // phone-shaped capture
};

type Row = {
  id: string;
  name: string;
  url: string;
  build_type: "custom" | "style";
  style_name: string | null;
  description: string | null;
  screenshot_url: string | null;
  captured_at: string | null;
};

// Captures of the live sites shipped with this repo, keyed by client_sites id.
// Each one shows until the daily capture run stores something newer.
const TAKEN = "2026-12-24T02:59:00Z";
const LOCAL: Record<string, string> = {
  "58fc840a-2f91-4586-9473-d494ecd77cee": "trfox",
  "c1cd4031-d867-4bf0-8d9e-21dd80967ef6": "sporesrus",
};

// The same sites on an iPhone, for the phone gallery and the phone hero. Unlike
// the desktop captures these don't refresh daily: replace the file when a site's
// first screen changes. A site with none falls back to its desktop capture.
const PHONE: Record<string, string> = {
  "095ee266-54eb-48ba-95cb-3e14101ceb9d": "packperfect",
  "50c1ecb1-fc67-44bb-b8cf-ff4fa39b30bf": "vals",
  "58fc840a-2f91-4586-9473-d494ecd77cee": "trfox",
  "d30963c4-b763-49a6-9a0b-6846ebed21b1": "nextgenrest",
  "c1cd4031-d867-4bf0-8d9e-21dd80967ef6": "sporesrus",
  "dfcb7c58-09f5-40bf-83a5-539e03853fa4": "lecture",
};

const URL = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Vercel previews don't hold the database key, so they show this copy of the
// published rows (2026-12-24). Production always reads the table.
const PREVIEW: Row[] = [
  previewRow("095ee266-54eb-48ba-95cb-3e14101ceb9d", "PackPerfect", "https://packperfectinc.com"),
  previewRow("50c1ecb1-fc67-44bb-b8cf-ff4fa39b30bf", "Val's Elegant Barbershop", "https://valsbarbershop.vercel.app", "Barbershop"),
  previewRow("58fc840a-2f91-4586-9473-d494ecd77cee", "TRFox", "https://trfox.vercel.app"),
  previewRow("d30963c4-b763-49a6-9a0b-6846ebed21b1", "NextGenRest", "https://nextgenrest.vercel.app"),
  previewRow("c1cd4031-d867-4bf0-8d9e-21dd80967ef6", "SporesRUs", "https://sporesrus.vercel.app"),
  previewRow("dfcb7c58-09f5-40bf-83a5-539e03853fa4", "Lecture Notes", "https://lecturenotes-seven.vercel.app"),
];
function previewRow(id: string, name: string, url: string, style?: string): Row {
  return {
    id,
    name,
    url,
    build_type: style ? "style" : "custom",
    style_name: style ?? null,
    description: null,
    screenshot_url: null,
    captured_at: "2026-12-24T17:58:04.483Z",
  };
}

function toClientSite(row: Row): ClientSite {
  const { screenshot_url, captured_at, ...rest } = row;
  const image = screenshot_url
    ? { url: screenshot_url, manual: true }
    : (() => {
        const local = LOCAL[row.id];
        const stale = !row.captured_at || Date.parse(row.captured_at) < Date.parse(TAKEN);
        if (local && stale) {
          return { url: `/client-sites/${local}.webp`, manual: false };
        }
        const generated = capturedImageUrl(URL, row.id, captured_at);
        return generated ? { url: generated, manual: false } : null;
      })();
  const phone = PHONE[row.id] ? `/client-sites/phone/${PHONE[row.id]}.webp` : null;
  return { ...rest, image, phone };
}

export async function listClientSites(): Promise<ClientSite[]> {
  if (!URL || !KEY) return process.env.VERCEL_ENV === "preview" ? PREVIEW.map(toClientSite) : [];
  try {
    const res = await fetch(
      `${URL}/rest/v1/client_sites?select=id,name,url,build_type,style_name,description,screenshot_url,captured_at` +
        `&published=eq.true&order=sort_order.asc,created_at.asc`,
      {
        headers: { apikey: KEY, Authorization: `Bearer ${KEY}` },
        next: { revalidate: 300 },
      },
    );
    if (!res.ok) return [];
    const rows = (await res.json()) as Row[];
    return rows.map(toClientSite);
  } catch {
    // Supabase unreachable — the section just doesn't render (see
    // ClientSites.tsx), same "shippable without the backend" rule as /start.
    return [];
  }
}
