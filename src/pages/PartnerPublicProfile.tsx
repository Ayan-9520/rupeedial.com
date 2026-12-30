import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { CRM_API_URL } from "../data/partnerPlans";
import { isProHost, partnerPageLabel } from "../lib/partnerUrl";
import { ChooseExpert, markExpertVisit } from "../components/partner/ChooseExpert";
import {
  Award,
  Briefcase,
  Building2,
  Car,
  Check,
  Clock,
  GraduationCap,
  Globe,
  Home,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Share2,
  Shield,
  ShieldCheck,
  Star,
  TrendingUp,
  Trophy,
  X,
} from "lucide-react";

type Profile = {
  firm_name: string;
  slug: string;
  tagline: string | null;
  bio: string | null;
  city: string;
  state: string | null;
  pincode?: string | null;
  phone: string | null;
  email: string | null;
  whatsapp?: string | null;
  designation?: string | null;
  languages?: string | null;
  years?: string | null;
  since?: string | null;
  logo_url: string | null;
  photo_url?: string | null;
  firm_logo_url?: string | null;
  cover_url: string | null;
  products: string[];
  featured: boolean;
  contact_name: string | null;
  theme?: Record<string, string | boolean | number | null>;
};

function text(theme: Profile["theme"], key: string) {
  const value = theme?.[key];
  return typeof value === "string" ? value.trim() : "";
}

function lines(value: string) {
  return value.split(/\n+|then next line/i).map((line) => line.trim()).filter(Boolean);
}

function chips(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function safeHref(raw: string) {
  const value = raw.trim();
  return /^https?:\/\//i.test(value) ? value : "";
}

function ratingValue(raw: string) {
  const n = Number(raw.replace(/[^\d.]/g, ""));
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.min(5, n);
}

function Stars({ value, onDark = false }: { value: number; onDark?: boolean }) {
  const full = Math.floor(value);
  const fraction = value - full;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const amount = i < full ? 1 : i === full ? fraction : 0;
        return (
          <span key={i} className="relative inline-block size-4">
            <Star className={`size-4 ${onDark ? "text-white/30" : "text-[#d7ead4]"}`} />
            {amount > 0 ? (
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${amount * 100}%` }}>
                <Star className="size-4 fill-[#128a3e] text-[#128a3e]" />
              </span>
            ) : null}
          </span>
        );
      })}
    </span>
  );
}

const PartnerPublicProfile: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cardOpen, setCardOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(`${CRM_API_URL}/api/public/partners/${encodeURIComponent(slug)}`);
        if (res.status === 404) throw new Error("This partner page is not published yet.");
        if (!res.ok) throw new Error("Could not load profile");
        const data = (await res.json()) as Profile;
        setProfile(data);
        if (slug) markExpertVisit(slug);
        document.title = `${data.contact_name || data.firm_name} | RupeeDial Partner`;
        setError(null);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error");
        setProfile(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  const pageUrl = useMemo(() => {
    if (!slug) return "";
    if (isProHost()) return `${window.location.origin}/${slug}`;
    return `https://pro.rupeedial.com/${slug}`;
  }, [slug]);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f4f1ea]">
        <Loader2 className="size-6 animate-spin text-[#0f6b34]" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f4f1ea] px-4 text-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1c2430]">Partner page not available</h1>
          <p className="mt-2 text-sm text-[#5c6570]">{error}</p>
          <Link to={isProHost() ? "/" : "/expert"} className="mt-6 inline-block text-sm font-semibold text-[#0f6b34]">
            Back to experts
          </Link>
        </div>
      </div>
    );
  }

  const theme = profile.theme || {};
  const contact = (profile.contact_name || "").trim();
  const person = (contact.split(/\s+/).length > 1 || contact.length >= 8)
    ? contact
    : (profile.firm_name || contact || text(theme, "founder") || "Partner");
  const company = profile.firm_name || person;
  const initial = person.trim().charAt(0).toUpperCase() || "R";
  const companyInitial = company.trim().charAt(0).toUpperCase() || "R";
  const pageLabel = slug ? partnerPageLabel(slug) : "";
  const place = [profile.city, profile.state, profile.pincode].filter(Boolean).join(", ");
  const mission = text(theme, "mission");
  const vision = text(theme, "vision");
  const address = text(theme, "address");
  const founder = text(theme, "founder");
  const founded = text(theme, "founded");
  const areas = chips(text(theme, "areas"));
  const portrait = profile.photo_url || profile.logo_url || "";
  const firmLogo = profile.firm_logo_url || "";
  const badge = profile.featured ? "Featured partner" : "Verified partner";
  const rating = ratingValue(text(theme, "stat_rating"));
  const reviews = lines(text(theme, "reviews")).map((line) => {
    const [name, score, ...rest] = line.split("|").map((part) => part.trim());
    return { name, rating: ratingValue(score || ""), text: rest.join(" | ") };
  });
  const reviewAvg = reviews.some((item) => item.rating)
    ? reviews.reduce((sum, item) => sum + (item.rating || 0), 0) / reviews.filter((item) => item.rating).length
    : null;
  const stats = [
    text(theme, "stat_business") ? { value: text(theme, "stat_business"), label: "Business assisted" } : null,
    text(theme, "stat_families") ? { value: text(theme, "stat_families"), label: "Families served" } : null,
    rating ? { value: rating.toFixed(1), label: "Customer rating" } : null,
  ].filter(Boolean) as { value: string; label: string }[];
  const website = safeHref(text(theme, "website"));
  const extraLinks = lines(text(theme, "links"))
    .map((line) => {
      const [label, href] = line.split("|").map((part) => part.trim());
      const url = safeHref(href || "");
      return url ? { label: label || url, url } : null;
    })
    .filter(Boolean) as { label: string; url: string }[];
  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: person, url: pageUrl });
        return;
      }
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const productIcon = (name: string) => {
    const low = name.toLowerCase();
    if (low.includes("home")) return Home;
    if (low.includes("business") || low.includes("msme")) return Briefcase;
    if (low.includes("car") || low.includes("auto")) return Car;
    if (low.includes("education")) return GraduationCap;
    if (low.includes("insurance")) return Shield;
    return Building2;
  };
  const savedHours = [
    ["Monday – Friday", text(theme, "hours_weekday")],
    ["Saturday", text(theme, "hours_saturday")],
    ["Sunday", text(theme, "hours_sunday")],
  ].filter(([, value]) => Boolean(value));
  const hours = savedHours.length > 0
    ? savedHours
    : [
        ["Monday – Friday", "10:00 AM – 07:00 PM"],
        ["Saturday", "10:00 AM – 05:00 PM"],
        ["Sunday", "Closed"],
      ];
  const teamSize = text(theme, "team_size");
  const whatsappNumber = profile.whatsapp || profile.phone || "";
  const wa = whatsappNumber ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}` : "";

  return (
    <div className="min-h-screen bg-[#f3fbf6] text-[#1c2430]">
      <header className="border-b border-[#0c4d28] bg-[#0e4d28] text-white">
        <div className="mx-auto flex h-14 w-full max-w-[1180px] items-center justify-between px-4">
          <a href={isProHost() ? "https://rupeedial.com" : "/"} className="text-sm font-bold tracking-wide text-white">RupeeDial</a>
          <nav className="flex items-center gap-2 text-sm font-semibold">
            <a href={isProHost() ? "https://rupeedial.com" : "/"} className="rounded-full px-3 py-1.5 text-white/90 hover:bg-white/10">Website</a>
            <Link to={isProHost() ? "/" : "/expert"} className="rounded-full bg-white px-3 py-1.5 text-[#0e4d28]">Experts</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-[1180px] items-start gap-3 px-4 py-3 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-3">
        <p className="text-xs text-[#5d7388]">Partners / {person}</p>
        <section className="relative overflow-hidden rounded-2xl border border-[#d7f0df] bg-[linear-gradient(120deg,#eefbf3_0%,#f7fffb_55%,#e7f8ee_100%)] p-4 shadow-sm">
          <div className="pointer-events-none absolute -right-6 bottom-0 h-24 w-40 rounded-full bg-[#b7ebc8]/70 blur-2xl" />
          <div className="relative flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex min-w-0 gap-3">
              {portrait ? (
                <img src={portrait} alt="" className="size-16 shrink-0 rounded-2xl border border-white object-cover shadow-sm sm:size-[72px]" />
              ) : (
                <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[#128a3e] text-xl font-bold text-white sm:size-[72px]">{initial}</div>
              )}
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#128a3e]"><Check className="size-3.5" /> {badge}</p>
                <h1 className="font-display text-2xl font-bold leading-tight text-[#390A5D]">{person}</h1>
                <p className="text-sm text-[#3d4652]">{profile.designation || "Loan partner"}{company && company !== person ? ` · ${company}` : ""}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5c6570]">
                  {place && <span className="inline-flex items-center gap-1"><MapPin className="size-3.5 text-[#128a3e]" /> {place}</span>}
                  {(profile.since || founded) && <span>Since {profile.since || founded}</span>}
                </div>
              </div>
            </div>
            {rating ? (
              <div className="w-full shrink-0 rounded-xl bg-white px-3 py-2 text-right shadow-sm sm:w-auto">
                <Stars value={rating} />
                <p className="text-lg font-bold leading-none text-[#390A5D]">{rating.toFixed(1)}<span className="text-xs font-medium text-[#6b7280]"> / 5</span></p>
                {text(theme, "stat_families") ? <p className="mt-0.5 text-[11px] text-[#6b7280]">Based on {text(theme, "stat_families")} families</p> : null}
              </div>
            ) : null}
          </div>
          {profile.tagline && <p className="relative mt-3 max-w-3xl text-sm leading-5 text-[#3d4652]">{profile.tagline}</p>}
          <div className="relative mt-3 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1">
            {slug ? <ChooseExpert slug={slug} city={profile.city} variant="gold" /> : null}
            {profile.phone ? <a href={`tel:${profile.phone}`} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#128a3e] bg-white px-3 text-xs font-semibold text-[#128a3e] shadow-sm"><Phone className="size-3.5" /> {profile.phone}</a> : null}
            {wa ? <a href={wa} target="_blank" rel="noreferrer" className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#128a3e] bg-white px-3 text-xs font-semibold text-[#128a3e] shadow-sm">WhatsApp</a> : null}
            {profile.email ? <a href={`mailto:${profile.email}`} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#128a3e] bg-white px-3 text-xs font-semibold text-[#128a3e] shadow-sm"><Mail className="size-3.5" /> {profile.email}</a> : null}
            <button type="button" onClick={() => void share()} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#128a3e] bg-white px-3 text-xs font-semibold text-[#128a3e] shadow-sm"><Share2 className="size-3.5" /> {copied ? "Copied" : "Share"}</button>
          </div>
        </section>
            {profile.products?.length > 0 && (
              <section className="rounded-2xl border border-[#e5f3ea] bg-white px-3 py-3 shadow-sm">
                <h2 className="font-display text-sm font-bold text-[#390A5D]">Services & Products</h2>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
                  {profile.products.map((product) => {
                    const Icon = productIcon(product);
                    return (
                      <article key={product} className="rounded-xl border border-[#e7f3eb] bg-[#f7fdf9] px-2 py-2 text-center">
                        <Icon className="mx-auto size-4 text-[#128a3e]" />
                        <p className="mt-1 text-xs font-semibold leading-4 text-[#1c2430]">{product}</p>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            <div className="grid items-start gap-3 lg:grid-cols-[1.45fr_0.85fr]">
              <section className="rounded-2xl border border-[#e5f3ea] bg-white p-4 shadow-sm">
                <h2 className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#390A5D]"><Building2 className="size-4 text-[#128a3e]" /> Business Details</h2>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {[
                    ["Business name", company],
                    ["Partner type", profile.designation || ""],
                    ["Operating location", address || place],
                    ["Service area", areas.length ? " " : ""],
                    ["Established", founded],
                    ["Team size", teamSize],
                    ["Founder", founder],
                    ["Experience", profile.years || ""],
                    ["Languages", profile.languages || ""],
                    ["Working since", profile.since || ""],
                  ].filter(([, value]) => Boolean(value)).map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-3">
                      <dt className="inline-flex items-center gap-2 text-[#5c6570]"><span className="text-[#128a3e]">•</span> {label}</dt>
                      <dd className="max-w-[62%] text-right font-semibold text-[#1c2430]">
                        {label === "Service area" ? (
                          <span className="flex flex-wrap justify-end gap-1.5">
                            {areas.map((area) => (
                              <span key={area} className="rounded-full bg-[#e8f8ee] px-2.5 py-0.5 text-[11px] font-semibold text-[#128a3e]">{area}</span>
                            ))}
                          </span>
                        ) : value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
              <section className="rounded-2xl border border-[#e5f3ea] bg-white p-3 shadow-sm">
                <h2 className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#390A5D]"><Award className="size-4 text-[#128a3e]" /> Achievements & Certificates</h2>
                <div className="mt-2 space-y-1.5">
                  {[
                    { icon: Trophy, title: "Top Loan Performer", text: "Recognized for outstanding loan disbursement performance." },
                    { icon: GraduationCap, title: "Certified Loan Advisor", text: "RupeeDial Certified Financial Advisor." },
                    { icon: Star, title: "Customer Excellence Award", text: "Excellent customer service and client satisfaction." },
                    { icon: ShieldCheck, title: "Verified Financial Partner", text: "Verified and trusted partner of RupeeDial." },
                    { icon: TrendingUp, title: "Business Growth Achievement", text: "Successful business growth and loan assistance." },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-2 rounded-xl bg-[#f7fdf9] px-2.5 py-2">
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white text-[#128a3e]"><item.icon className="size-3.5" /></span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-4 text-[#1c2430]">{item.title}</p>
                        <p className="text-[10px] leading-4 text-[#5c6570]">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
            <section className="rounded-2xl border border-[#e5f3ea] bg-white p-4 shadow-sm">
              <h2 className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#390A5D]"><Clock className="size-4 text-[#128a3e]" /> Operating Hours</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {hours.map(([label, value]) => (
                  <li key={label} className="flex items-center justify-between gap-2 whitespace-nowrap rounded-xl bg-[#f7fdf9] px-2.5 py-2 text-[11px]">
                    <span className="text-[#5c6570]">{label.replace("Monday – Friday", "Mon–Fri")}</span>
                    {/closed/i.test(value) ? (
                      <span className="rounded-full bg-[#fde8e8] px-2 py-0.5 text-[11px] font-semibold text-[#d64545]">{value}</span>
                    ) : (
                      <span className="font-semibold text-[#1c2430]">{value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            {reviews.length > 0 && (
              <section className="rounded-2xl border border-[#e5f3ea] bg-white p-3 shadow-sm">
                <div className="flex items-end justify-between gap-3">
                  <h2 className="font-display text-sm font-bold text-[#390A5D]">Customer Reviews</h2>
                  {reviewAvg ? <span className="text-sm font-semibold text-[#128a3e]">{reviewAvg.toFixed(1)} / 5</span> : null}
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {reviews.map((review) => (
                    <article key={`${review.name}-${review.text}`} className="rounded-2xl border border-[#e4eef3] bg-[#f7fbfd] p-4">
                      <div className="flex items-center gap-3">
                        <span className="grid size-9 place-items-center rounded-full bg-[#0c2340] text-xs font-bold text-white">{review.name.slice(0, 2).toUpperCase()}</span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#16324f]">{review.name}</p>
                          {review.rating ? <Stars value={review.rating} /> : null}
                        </div>
                      </div>
                      {review.text && <p className="mt-3 text-sm leading-6 text-[#3d4652]">{review.text}</p>}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {profile.bio && (
              <section className="rounded-3xl border border-[#d7e7ee] bg-white p-5 shadow-sm">
                <h2 className="font-display text-lg font-bold text-[#16324f]">Story</h2>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{profile.bio}</p>
              </section>
            )}

            {(mission || vision) && (
              <div className="grid gap-4 sm:grid-cols-2">
                {mission && <article className="rounded-3xl border border-[#d7e7ee] bg-white p-5"><h3 className="text-sm font-bold text-[#16324f]">Mission</h3><p className="mt-2 text-sm leading-6">{mission}</p></article>}
                {vision && <article className="rounded-3xl border border-[#d7e7ee] bg-white p-5"><h3 className="text-sm font-bold text-[#16324f]">Vision</h3><p className="mt-2 text-sm leading-6">{vision}</p></article>}
              </div>
            )}

            {(website || extraLinks.length > 0) && (
              <div className="flex flex-wrap gap-2">
                {website && <a href={website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#128a3e]"><Globe className="size-3" /> Website</a>}
                {extraLinks.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#128a3e]">{link.label}</a>
                ))}
              </div>
            )}
          </div>
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <article className="relative overflow-hidden rounded-2xl border border-[#e5f3ea] bg-white shadow-sm">
              <div className="pointer-events-none absolute -right-8 -top-10 h-24 w-28 rounded-full bg-[#128a3e]/20 blur-xl" />
              <div className="relative px-5 pb-5 pt-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a7a4c]"><Check className="size-4" /> RupeeDial Verified</p>
                <p className="text-[11px] text-[#5d7388]">Official partner on RupeeDial</p>
                <div className="mt-4 flex items-center gap-3">
                  {firmLogo || portrait ? (
                    <img src={firmLogo || portrait} alt="" className="size-14 rounded-2xl object-cover" />
                  ) : (
                    <div className="grid size-14 place-items-center rounded-2xl bg-[#e8f6ee] text-xl font-bold text-[#0e4d28]">{companyInitial}</div>
                  )}
                  <div>
                    <p className="font-bold">{person}</p>
                    <p className="text-xs text-[#6b7280]">{profile.designation || "Loan partner"}</p>
                    <p className="text-xs font-medium text-[#0e4d28]">{company}</p>
                  </div>
                </div>
                {place && <p className="mt-3 inline-flex items-center gap-1 text-xs text-[#5c6570]"><MapPin className="size-3.5" /> {place}</p>}
                {profile.products?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {profile.products.slice(0, 4).map((product) => (
                      <span key={product} className="rounded-lg border border-[#d5e6ee] bg-[#f7fbfd] px-2 py-1 text-[11px] font-medium text-[#16324f]">{product}</span>
                    ))}
                  </div>
                )}
                <div className="mt-4 flex items-center gap-3">
                  <div className="rounded-xl border border-[#e4eef3] bg-white p-2">
                    <QRCodeSVG value={pageUrl} size={108} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#16324f]">Scan & open profile</p>
                    <p className="mt-1 text-xs leading-5 text-[#5d7388]">View this partner on RupeeDial</p>
                    <p className="mt-2 break-all text-[11px] text-[#128a3e]">{pageLabel}</p>
                  </div>
                </div>
                <a href={pageUrl} className="mt-3 flex w-full items-center justify-center rounded-full bg-[#128a3e] py-2.5 text-sm font-semibold text-white">
                  Open on RupeeDial
                </a>
                {slug ? <div className="mt-2"><ChooseExpert slug={slug} city={profile.city} variant="line" /></div> : null}
              </div>
            </article>
            {stats.length > 0 && (
              <article className="rounded-3xl border border-[#d7e7ee] bg-white p-4 shadow-sm">
                <h2 className="text-sm font-bold text-[#16324f]">Quick Stats</h2>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  {stats.map((item) => (
                    <div key={item.label}>
                      <p className="text-sm font-bold text-[#128a3e]">{item.value}</p>
                      <p className="mt-1 text-[10px] leading-tight text-[#5d7388]">{item.label}</p>
                    </div>
                  ))}
                </div>
              </article>
            )}
          </aside>
      </main>
      <footer className="mt-6 border-t border-[#d7ead4] bg-white">
        <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-sm">
          <p className="font-semibold text-[#0e4d28]">RupeeDial Partner</p>
          <div className="flex items-center gap-4 font-medium text-[#128a3e]">
            <a href={isProHost() ? "https://rupeedial.com" : "/"}>Website</a>
            <Link to={isProHost() ? "/" : "/expert"}>Experts</Link>
          </div>
        </div>
      </footer>

      {cardOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <button type="button" className="absolute inset-0 bg-black/60" aria-label="Close" onClick={() => setCardOpen(false)} />
          <div className="relative w-full max-w-sm overflow-hidden rounded-[28px] bg-white shadow-xl">
            <div className="border-b border-[#d7ead4] bg-[#f3faf5] px-6 py-5">
              <button type="button" className="absolute right-4 top-4 text-[#0f6b34]" onClick={() => setCardOpen(false)}><X className="size-4" /></button>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0f6b34]">Visiting card</p>
              <h3 className="mt-2 text-2xl font-bold text-[#14281c]">{person}</h3>
              <p className="text-sm text-[#5c6570]">{company}</p>
            </div>
            <div className="p-6">
              <div className="grid place-items-center rounded-2xl bg-[#f6f3ec] p-4">
                <QRCodeSVG value={pageUrl} size={180} />
              </div>
              <p className="mt-3 text-center text-xs text-[#6b7280]">{pageLabel}</p>
              {place && <p className="mt-2 text-center text-sm">{place}</p>}
              <p className="mt-3 text-center text-xs text-[#5c6570]">Share this card. Customers reach you through RupeeDial.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnerPublicProfile;
