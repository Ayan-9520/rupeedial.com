import { CRM_API_URL } from "../data/partnerPlans";

export type PublicSlab = {
  label: string;
  target_value: number;
  reward_title: string;
  reward_destination: string;
  travellers: number;
  reward_kind: string;
  min_value: number;
  max_value: number;
  voucher_amount: number;
  voucher_quantity: number;
};

export type PublicContest = {
  id: string;
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  travel_package: string;
  start_on: string;
  end_on: string;
  pdd_deadline: string;
  winner_announce_on: string;
  travel_start: string;
  travel_end: string;
  products: string[];
  terms: string;
  require_pdd: boolean;
  slabs: PublicSlab[];
};

export type ContestPromo = {
  strip_text: string;
  popup_enabled: boolean;
  popup_delay_seconds: number;
  popup_frequency_hours: number;
  floating_trophy: boolean;
  popup_pages: string[];
  strip_enabled?: boolean;
  banner_enabled?: boolean;
  cta_text?: string;
  cta_destination?: string;
  mobile_banner?: boolean;
};

export type PublicContestFeed = {
  items: PublicContest[];
  published: number;
  promo: ContestPromo;
  message: string;
};

const EMPTY: PublicContestFeed = {
  items: [],
  published: 0,
  promo: {
    strip_text: "",
    popup_enabled: false,
    popup_delay_seconds: 5,
    popup_frequency_hours: 24,
    floating_trophy: false,
    popup_pages: [],
  },
  message: "No published contests",
};

export async function loadPublicContests(): Promise<PublicContestFeed> {
  try {
    const res = await fetch(`${CRM_API_URL}/api/public/contests`);
    if (!res.ok) return EMPTY;
    const data = (await res.json()) as PublicContestFeed;
    return {
      items: data.items || [],
      published: data.published || 0,
      promo: { ...EMPTY.promo, ...(data.promo || {}) },
      message: data.message || "",
    };
  } catch {
    return EMPTY;
  }
}

export function recordContestVisit(path: string, slug = "", source = "website", eventKey = "page_view") {
  const device = typeof window !== "undefined" && window.innerWidth < 768 ? "mobile" : "desktop";
  void fetch(`${CRM_API_URL}/api/public/contests/visit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path, slug, source, event_key: eventKey, device }),
  }).catch(() => undefined);
}

export function inr(value: number) {
  const n = Number(value) || 0;
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(n >= 1e8 ? 0 : 2).replace(/\.00$/, "")} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2).replace(/\.00$/, "")} L`;
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

export function prettyDate(value: string) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function countdownParts(endOn: string) {
  const end = new Date(`${endOn}T23:59:59`).getTime();
  const diff = Math.max(0, end - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  return { days, hours, minutes };
}
