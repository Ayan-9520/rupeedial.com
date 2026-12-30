// src/pages/ExpertPage.tsx
import React, { useEffect, useMemo, useState } from "react";
import { CRM_API_URL } from "../data/partnerPlans";
import { partnerPageHref } from "../lib/partnerUrl";
import { ChooseExpert } from "../components/partner/ChooseExpert";
import { LOAN_MENU } from "../data/loanMenu";
type LoanCategory =
  | "all"
  | "home"
  | "business"
  | "car"
  | "personal"
  | "msme"
  | "lap"
  | "credit-card";

interface Expert {
  id: number;
  name: string;
  role: string;
  experience: string;
  speciality: string;
  company?: string;
  badge: string;
  categories: LoanCategory[];
  phone?: string;
  locations?: string[];
  serviceSlug?: string;
  avatarUrl?: string;
  profileUrl?: string;
  slug?: string;
  tagline?: string;
  products?: string[];
}

const ExpertPage: React.FC = () => {
  useEffect(() => {
  document.title =
    "Talk to Loan Experts | Home, Business, MSME & Personal Loan Help | RupeeDial";

  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    document.head.appendChild(meta);
  }

  meta.setAttribute(
    "content",
    "Connect with verified RupeeDial loan experts for home loan, MSME, personal loan, business loan, car loan and credit cards. Get free expert guidance across India."
  );

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", "https://rupeedial.com/expert");
}, []);

  const [loanCategory, setLoanCategory] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  const [experts, setExperts] = useState<Expert[]>([]);
  const [notice] = useState("");

  // Published partners are the experts. Pincode and city come from their CRM profile.
  useEffect(() => {
    let cancelled = false;
    const productCategory = (name: string): LoanCategory | null => {
      const s = name.toLowerCase();
      if (s.includes("credit") && s.includes("card")) return "credit-card";
      if (s.includes("lap") || s.includes("against property")) return "lap";
      if (s.includes("home")) return "home";
      if (s.includes("car") || s.includes("auto")) return "car";
      if (s.includes("personal")) return "personal";
      if (s.includes("msme") || s.includes("mudra")) return "msme";
      if (s.includes("business") || s.includes("sme")) return "business";
      return null;
    };
    async function loadExperts() {
      try {
        const res = await fetch(`${CRM_API_URL}/api/public/directory/partners?limit=100`);
        if (!res.ok) throw new Error("Network response not ok");
        const data = await res.json();
        const normalized = ((data.items || []) as Record<string, unknown>[]).map((item, index) => {
          const products = Array.isArray(item.products) ? item.products.map(String) : [];
          const categories = products
            .map(productCategory)
            .filter((c): c is LoanCategory => Boolean(c));
          const cityName = String(item.city || "");
          const pin = String(item.pincode || "");
          const years = String(item.years || "").trim();
          const phone = String(item.whatsapp || item.phone || "").trim();
          const contact = String(item.contact_name || "").trim();
          const firm = String(item.firm_name || "").trim();
          const display = contact.split(/\s+/).length > 1 || contact.length >= 8 ? contact : firm || contact || "Partner";
          const yearsNum = years.replace(/years?/i, "").trim();
          return {
            id: index + 1,
            name: display,
            role: String(item.designation || "Loan partner"),
            company: firm && firm !== display ? firm : "",
            experience: yearsNum ? (yearsNum === "1" ? "1 year" : `${yearsNum} years`) : "",
            speciality: products.slice(0, 3).join(", "),
            products,
            tagline: String(item.tagline || "").trim(),
            badge: item.featured ? "Featured" : "Verified",
            categories,
            locations: [cityName, item.state ? String(item.state) : "", pin].filter(Boolean),
            phone,
            avatarUrl: String(item.logo_url || ""),
            profileUrl: item.slug ? partnerPageHref(String(item.slug)) : "",
            slug: String(item.slug || ""),
          };
        }) as Expert[];
        if (!cancelled) setExperts(normalized);
      } catch (err) {
        console.error("Failed to fetch experts", err);
        if (!cancelled) setExperts([]);
      }
    }
    loadExperts();
    return () => {
      cancelled = true;
    };
  }, []);

  // Filter logic
const visibleExperts = useMemo(() => {
  const k = keyword.trim().toLowerCase();
  const cityStr = city.trim().toLowerCase();
  const pinStr = pincode.trim();

  // 🔹 STEP 1: strict filter
  const filtered = experts.filter((exp) => {
    const picked = LOAN_MENU.find((item) => item.value === loanCategory);
    const productText = `${(exp.products || []).join(" ")} ${exp.speciality || ""}`.toLowerCase();
    const catOk =
      loanCategory === "all" ||
      (exp.categories || []).includes(loanCategory as LoanCategory) ||
      Boolean(picked?.match && (productText.includes(picked.match) || (picked.match === "lap" && productText.includes("against property")) || (picked.match === "car" && productText.includes("auto")) || (picked.match === "credit" && productText.includes("card"))));

    const composite = `${exp.name || ""} ${exp.role || ""} ${exp.company || ""} ${exp.speciality || ""} ${(exp.locations || []).join(" ")}`.toLowerCase();
    const kwOk = !k || composite.includes(k);

    let cityOk = true;
    if (cityStr) {
      cityOk = (exp.locations || []).some((loc) =>
        (loc || "").toLowerCase().includes(cityStr)
      );
    }

    let pinOk = true;
    if (pinStr) {
      pinOk = (exp.locations || []).some((loc) =>
        (loc || "").includes(pinStr)
      );
    }

    return catOk && kwOk && cityOk && pinOk;
  });

  return filtered;
}, [experts, loanCategory, keyword, city, pincode]);


  const resultSummary = () => {
    const count = visibleExperts.length;
    const catLabel = LOAN_MENU.find((item) => item.value === loanCategory)?.label || loanCategory;
    const parts: string[] = [];
    parts.push(count === 0 ? "No experts found" : count === 1 ? "Showing 1 expert" : `Showing ${count} experts`);
    if (loanCategory !== "all") parts.push(`for ${catLabel}`);
    if (keyword.trim()) parts.push(`matching "${keyword.trim()}"`);
    if (city.trim()) parts.push(`in ${city.trim()}`);
    if (pincode.trim()) parts.push(`pincode ${pincode.trim()}`);
    return parts.join(" ");
  };

  const quickChip = (label: string, cat: LoanCategory, kw?: string) => (
    <button
      key={label}
      type="button"
      onClick={() => {
        setLoanCategory(cat);
        if (kw) setKeyword(kw);
      }}
      className="inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-medium text-[#1c2430] hover:border-[#0f6b34]"
    >
      {label}
    </button>
  );

  function initials(name?: string) {
    if (!name) return "NA";
    const parts = name.trim().split(" ").filter(Boolean);
    if (parts.length === 0) return "NA";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  return (
    <main className="bg-[#f7f5f0] text-[#14281c]">
      {/* Top search */}
      <section className="border-b border-[#e7e1d6] bg-[#f4f1ea]">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0f6b34]">Verified partners</p>
                <h1 className="text-2xl font-bold tracking-tight text-[#14281c] md:text-3xl">Talk to a loan expert near you</h1>
              </div>
              <p className="max-w-sm text-[11px] leading-5 text-[#6b7280]">RupeeDial compares options. Approval, rates and disbursal stay with the bank or NBFC.</p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="grid grid-cols-1 items-end gap-3 rounded-3xl border border-[#d8efe6] bg-white px-4 py-4 shadow-[0_18px_50px_rgba(16,102,42,0.08)] md:grid-cols-[220px,1fr,160px,140px,140px] md:px-5"
            >
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Loan Category</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs">🏦</span>
                  <select value={loanCategory} onChange={(e) => setLoanCategory(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-8 py-2 text-xs md:text-sm text-[#390A5D]">
                    {LOAN_MENU.map((item) => (
                      <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Search by loan type / expert name / keyword</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 text-sm">🔍</span>
                  <input type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g. Home Loan, Business Loan, Amit Sharma..." className="w-full rounded-lg border border-slate-300 bg-white px-8 py-2 text-xs md:text-sm text-[#390A5D]" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">City</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 text-sm">📍</span>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. New Delhi" className="w-full rounded-lg border border-slate-300 bg-white px-8 py-2 text-xs md:text-sm text-[#390A5D]" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Pincode</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 text-sm">🏷️</span>
                  <input type="text" value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="e.g. 110001" maxLength={6} className="w-full rounded-lg border border-slate-300 bg-white px-8 py-2 text-xs md:text-sm text-[#390A5D]" />
                </div>
              </div>

              <div>
                <button type="submit" className="inline-flex w-full items-center justify-center rounded-xl bg-[#10662A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm">Search Experts</button>
              </div>
            </form>

            <div className="flex flex-wrap gap-2 mt-1">
              <span className="text-[11px] text-slate-500 mr-1">Popular searches:</span>
              {[
                ["Home Loan Expert", "home", "Home Loan"],
                ["Business / MSME Loan", "business", "Business Loan"],
                ["Car Loan", "car", "Car Loan"],
                ["Personal Loan", "personal", "Personal Loan"],
                ["Credit Card Help", "credit-card", "Credit Card"],
              ].map(([label, cat, kw]) => quickChip(label as string, cat as LoanCategory, kw as string))}
            </div>

          </div>
        </div>
      </section>

      {/* Expert list */}
      <section id="expert-list" className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        {notice ? (
          <p className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">{notice}</p>
        ) : null}
        <p className="mb-4 text-sm font-medium text-[#5c6570]">{resultSummary()}</p>

        {visibleExperts.length === 0 ? (
          <p className="text-center text-sm text-slate-500">No experts found for your search. Try another keyword, category, city, or pincode.</p>
        ) : (
          <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleExperts.map((exp) => (
              <article
                key={exp.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#d7ead4] bg-white shadow-[0_10px_24px_rgba(16,102,42,0.05)]"
              >
                <div className="h-1 bg-[linear-gradient(90deg,#0e4d28,#8fd4a8)]" />
                <div className="flex flex-1 flex-col p-3">
                  <div className="flex items-start gap-2">
                    <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#0e4d28] text-xs font-bold text-white">
                      {exp.avatarUrl ? (
                        <img src={exp.avatarUrl} alt="" className="size-10 object-cover" />
                      ) : (
                        initials(exp.name)
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1">
                        <h3 className="truncate font-display text-sm font-bold text-[#14281c]">{exp.name || "Partner"}</h3>
                        <span className="shrink-0 rounded-full bg-[#e8f6ee] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#0e4d28]">
                          {exp.badge || "Verified"}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#5c6570]">
                        {exp.role}{exp.experience ? ` · ${exp.experience}` : ""}
                      </p>
                      {exp.company ? <p className="truncate text-xs font-medium text-[#0e4d28]">{exp.company}</p> : null}
                    </div>
                  </div>

                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    <div className="rounded-xl bg-[#f3faf5] px-2 py-1.5">
                      <p className="text-[9px] font-semibold uppercase tracking-wide text-[#6b7280]">Location</p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-[#14281c]">{(exp.locations || []).filter(Boolean).join(", ") || "India"}</p>
                    </div>
                    <div className="rounded-xl bg-[#f6f3ec] px-2 py-1.5">
                      <p className="text-[9px] font-semibold uppercase tracking-wide text-[#6b7280]">{exp.experience ? "Experience" : "Contact"}</p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-[#14281c]">{exp.experience || "Through RupeeDial"}</p>
                    </div>
                  </div>

                  <div className="mt-2">
                    <p className="text-[9px] font-semibold uppercase tracking-wide text-[#6b7280]">Handles</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {(exp.products && exp.products.length > 0 ? exp.products.slice(0, 2) : ["Loan enquiries"]).map((product) => (
                        <span key={product} className="max-w-full truncate rounded-full border border-[#d7ead4] bg-white px-2 py-0.5 text-[10px] font-medium text-[#0e4d28]">
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="mt-2 line-clamp-2 text-[11px] leading-4 text-[#5c6570]">
                    {exp.tagline || "Your request stays on RupeeDial. This expert replies from the platform."}
                  </p>

                  <div className="mt-auto space-y-1.5 pt-3">
                    {exp.slug ? <ChooseExpert slug={exp.slug} city={(exp.locations || [])[0]} compact /> : null}
                    {exp.profileUrl ? (
                      <a
                        href={exp.profileUrl}
                        className="inline-flex w-full items-center justify-center rounded-full border border-[#b7dcc4] px-3 py-2 text-xs font-semibold text-[#0e4d28] hover:bg-[#f3faf5]"
                      >
                        View profile
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

    </main>
  );
};

export default ExpertPage;
