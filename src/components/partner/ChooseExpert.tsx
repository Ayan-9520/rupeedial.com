import React, { useEffect, useState } from "react";
import { CRM_API_URL } from "../../data/partnerPlans";
import { productMenus } from "../../data/navProducts";

function sessionKey() {
  const storageKey = "rd-profile-session";
  const existing = sessionStorage.getItem(storageKey);
  if (existing) return existing;
  const next = `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  sessionStorage.setItem(storageKey, next);
  return next;
}

export function markExpertVisit(slug: string) {
  if (!slug) return;
  const seen = `rd-visit-${slug}`;
  if (sessionStorage.getItem(seen)) return;
  sessionStorage.setItem(seen, "1");
  void fetch(`${CRM_API_URL}/api/public/profile-visits`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug, session_key: sessionKey() }),
  }).catch(() => undefined);
}

export const ChooseExpert: React.FC<{ slug: string; city?: string; compact?: boolean; panel?: boolean; grow?: boolean; variant?: "solid" | "gold" | "line" }> = ({ slug, city, compact, panel, grow, variant = "solid" }) => {
  const [open, setOpen] = useState(Boolean(panel));
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [loanType, setLoanType] = useState("Personal Loan");
  const [cityValue, setCityValue] = useState(city || "");
  const [pincode, setPincode] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (city) setCityValue(city);
  }, [city]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (name.trim().length < 2 || mobile.length !== 10) {
      setError("Enter your name and 10-digit mobile.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`${CRM_API_URL}/api/public/expert-leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          name: name.trim(),
          mobile,
          loan_type: loanType,
          city: cityValue.trim(),
          pincode,
          note: note.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "Could not send your request");
      setMessage(data.message || "Request sent. The expert will contact you from RupeeDial.");
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your request");
    } finally {
      setBusy(false);
    }
  };

  const field = "mt-1.5 w-full rounded-2xl border border-[#e4ddd0] bg-white px-3.5 py-3 text-sm text-[#14281c] outline-none placeholder:text-[#9a9388] focus:border-[#0e4d28]";

  if (message && !panel) {
    return <p className={`${grow ? "order-last basis-full" : ""} rounded-2xl border border-[#d7ead4] bg-[#f3faf5] px-4 py-3 text-sm font-medium text-[#0e4d28]`}>{message}</p>;
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => {
          markExpertVisit(slug);
          setOpen(true);
        }}
        className={variant === "gold"
          ? "inline-flex h-9 items-center gap-2 rounded-full bg-[#128a3e] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#0e7434]"
          : variant === "line"
            ? "inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-[#128a3e] bg-white px-4 text-sm font-semibold text-[#128a3e] hover:bg-[#f3fbf6]"
            : grow
              ? "min-w-[220px] flex-1 rounded-full bg-[#0e4d28] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0c3d22]"
              : "w-full rounded-full bg-[#0e4d28] px-3 py-2.5 text-sm font-semibold text-white hover:bg-[#0c3d22]"}
      >
        {variant === "gold" ? "Choose as Partner" : variant === "line" ? "Save Partner" : "Choose this expert"}
      </button>
    );
  }

  const loanSelect = (
    <select value={loanType} onChange={(e) => setLoanType(e.target.value)} className={field}>
      {productMenus.map((group) => (
        <optgroup key={group.title} label={group.title}>
          {group.links.map((loan) => (
            <option key={loan.to} value={loan.label}>{loan.label}</option>
          ))}
        </optgroup>
      ))}
    </select>
  );

  if (panel) {
    return (
      <form id="choose-expert" onSubmit={(event) => void submit(event)} className="flex h-full flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0e4d28]">Request</p>
        <h2 className="mt-2 font-display text-[1.65rem] font-semibold leading-tight tracking-tight text-[#14281c]">Choose this expert</h2>
        <p className="mt-2 text-sm leading-6 text-[#5c6570]">Your name and mobile stay on RupeeDial. This expert contacts you from the platform.</p>
        {message ? (
          <p className="mt-6 rounded-2xl bg-white px-4 py-4 text-sm font-medium leading-6 text-[#0e4d28]">{message}</p>
        ) : (
          <div className="mt-6 space-y-3">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#3d4652]">Full name
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={field} />
            </label>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#3d4652]">Mobile number
              <input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" placeholder="10-digit mobile" className={field} />
            </label>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#3d4652]">Loan
              {loanSelect}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#3d4652]">City
                <input value={cityValue} onChange={(e) => setCityValue(e.target.value)} placeholder="City" className={field} />
              </label>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#3d4652]">Pincode
                <input value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="6 digits" className={field} />
              </label>
            </div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#3d4652]">Note
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Amount, city, or when you need it" className={field} />
            </label>
            {error ? <p className="text-xs font-medium text-red-700">{error}</p> : null}
            <button type="submit" disabled={busy} className="w-full rounded-full bg-[#0e4d28] py-3 text-sm font-semibold text-white disabled:opacity-60">
              {busy ? "Sending…" : "Send to this expert"}
            </button>
          </div>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={(event) => void submit(event)} className={`${grow || variant === "gold" ? "order-last basis-full" : ""} relative space-y-2 rounded-2xl border border-[#d7ead4] bg-white p-4`}>
      <button type="button" onClick={() => setOpen(false)} className="absolute right-3 top-3 rounded-full border border-[#d7ead4] px-2 py-0.5 text-xs font-semibold text-[#0e4d28]">Close</button>
      <p className="pr-14 text-xs font-semibold text-[#0f6b34]">Your details stay on RupeeDial. The expert replies from the platform.</p>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-xl border border-[#d7ead4] bg-white px-3 py-2 text-sm" />
      <input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" placeholder="10-digit mobile" className="w-full rounded-xl border border-[#d7ead4] bg-white px-3 py-2 text-sm" />
      <select value={loanType} onChange={(e) => setLoanType(e.target.value)} className="w-full rounded-xl border border-[#d7ead4] bg-white px-3 py-2 text-sm">
        {productMenus.map((group) => (
          <optgroup key={group.title} label={group.title}>
            {group.links.map((loan) => (
              <option key={loan.to} value={loan.label}>{loan.label}</option>
            ))}
          </optgroup>
        ))}
      </select>
      {compact ? null : (
        <div className="grid grid-cols-2 gap-2">
          <input value={cityValue} onChange={(e) => setCityValue(e.target.value)} placeholder="City" className="w-full rounded-xl border border-[#d7ead4] bg-white px-3 py-2 text-sm" />
          <input value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="Pincode" className="w-full rounded-xl border border-[#d7ead4] bg-white px-3 py-2 text-sm" />
        </div>
      )}
      <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="What do you need?" className="w-full rounded-xl border border-[#d7ead4] bg-white px-3 py-2 text-sm" />
      {error ? <p className="text-xs text-red-700">{error}</p> : null}
      <button type="submit" disabled={busy} className="w-full rounded-full bg-[#0e4d28] py-2.5 text-sm font-semibold text-white disabled:opacity-60">
        {busy ? "Sending…" : "Send to this expert"}
      </button>
    </form>
  );
};
