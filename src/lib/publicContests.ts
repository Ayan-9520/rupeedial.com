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

export type ContestShowcaseCard = {
  name: string;
  title: string;
  contest: string;
  target_value: number;
  travellers: number;
  reward_kind: string;
};

export type ContestShowcase = {
  demo: boolean;
  title: string;
  tagline: string;
  start_on: string;
  end_on: string;
  items: PublicContest[];
  hall: ContestShowcaseCard[];
  destinations: string[];
  message: string;
};

export const DEMO_SHOWCASE: ContestShowcase = {
  demo: true,
  title: "The Grand Reward Challenge 2027",
  tagline: "Dream. Perform. Explore.",
  start_on: "2027-01-01",
  end_on: "2027-03-31",
  destinations: ["Kerala", "Phuket/Krabi", "Tashkent", "Singapore"],
  message: "Demo preview. Launch contests stay draft until authorized publish.",
  items: [
    {
      id: "demo-secured",
      slug: "grand-reward-challenge-2027-secured",
      title: "THE GRAND REWARD CHALLENGE 2027 — Secured Loans",
      category: "secured",
      tagline: "Dream. Perform. Explore.",
      description: "Secured loan contest preview.",
      travel_package: "3 Nights and 4 Days, including approved airfare and accommodation.",
      start_on: "2027-01-01",
      end_on: "2027-03-31",
      pdd_deadline: "2027-04-15",
      winner_announce_on: "2027-04-30",
      travel_start: "2027-05-01",
      travel_end: "2027-06-30",
      products: ["LAP", "Home Loan"],
      terms: "Qualification uses disbursed business in the contest window after PDD clearance.",
      require_pdd: true,
      slabs: [
        { label: "Kerala", target_value: 100000000, reward_title: "Kerala Escape", reward_destination: "Kerala", travellers: 1, reward_kind: "travel", min_value: 0, max_value: 0, voucher_amount: 0, voucher_quantity: 0 },
        { label: "Phuket", target_value: 150000000, reward_title: "Phuket Krabi", reward_destination: "Phuket/Krabi", travellers: 1, reward_kind: "travel", min_value: 0, max_value: 0, voucher_amount: 0, voucher_quantity: 0 },
        { label: "Phuket Duo", target_value: 250000000, reward_title: "Phuket Krabi Duo", reward_destination: "Phuket/Krabi", travellers: 2, reward_kind: "travel", min_value: 0, max_value: 0, voucher_amount: 0, voucher_quantity: 0 },
        { label: "Tashkent", target_value: 350000000, reward_title: "Tashkent Journey", reward_destination: "Tashkent", travellers: 2, reward_kind: "travel", min_value: 0, max_value: 0, voucher_amount: 0, voucher_quantity: 0 },
        { label: "Singapore", target_value: 500000000, reward_title: "Singapore Journey", reward_destination: "Singapore", travellers: 2, reward_kind: "travel", min_value: 0, max_value: 0, voucher_amount: 0, voucher_quantity: 0 },
      ],
    },
  ],
  hall: [
    { name: "Kerala", title: "Kerala Escape", contest: "Secured", target_value: 100000000, travellers: 1, reward_kind: "travel" },
    { name: "Phuket/Krabi", title: "Phuket Krabi", contest: "Secured", target_value: 150000000, travellers: 1, reward_kind: "travel" },
    { name: "Tashkent", title: "Tashkent Journey", contest: "Secured", target_value: 350000000, travellers: 2, reward_kind: "travel" },
    { name: "Singapore", title: "Singapore Journey", contest: "Secured", target_value: 500000000, travellers: 2, reward_kind: "travel" },
    { name: "Gift Voucher", title: "Used Car voucher", contest: "Used Car", target_value: 7500000, travellers: 0, reward_kind: "voucher" },
  ],
};

export async function loadContestShowcase(): Promise<ContestShowcase> {
  try {
    const res = await fetch(`${CRM_API_URL}/api/public/contests/showcase`);
    if (!res.ok) return DEMO_SHOWCASE;
    const data = (await res.json()) as ContestShowcase;
    if (!data?.hall?.length && !data?.items?.length) return DEMO_SHOWCASE;
    return {
      ...DEMO_SHOWCASE,
      ...data,
      items: data.items?.length ? data.items : DEMO_SHOWCASE.items,
      hall: data.hall?.length ? data.hall : DEMO_SHOWCASE.hall,
      destinations: data.destinations?.length ? data.destinations : DEMO_SHOWCASE.destinations,
    };
  } catch {
    return DEMO_SHOWCASE;
  }
}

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
