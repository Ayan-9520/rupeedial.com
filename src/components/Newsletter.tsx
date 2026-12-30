import { useState } from "react";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { apiUrl, newsletterSubscribeUrl } from "../config/api";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleSubscribe = async () => {
    const trimmed = email.trim();
    if (!trimmed) {
      setMessage({ type: "err", text: "Please enter your email address." });
      return;
    }
    if (!/\S+@\S+\.\S+/.test(trimmed)) {
      setMessage({ type: "err", text: "Please enter a valid email address." });
      return;
    }

    setLoading(true);
    setMessage(null);

    const endpoints = [apiUrl("newsletter/subscribe"), newsletterSubscribeUrl];

    try {
      let lastError = "Subscription failed. Please try again.";
      for (const url of endpoints) {
        try {
          const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: trimmed }),
          });
          const data = await res.json();
          if (data.success) {
            setMessage({
              type: data.email_sent === false ? "err" : "ok",
              text: data.message || "Subscribed successfully!",
            });
            if (data.email_sent !== false) setEmail("");
            return;
          }
          lastError = data.message || lastError;
        } catch {
          /* try next */
        }
      }
      setMessage({ type: "err", text: lastError });
    } catch {
      setMessage({ type: "err", text: "Something went wrong. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white px-4 py-14 sm:py-16">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#14803a] via-[#10662A] to-[#0B3F1A] px-6 py-12 text-center shadow-[0_24px_60px_rgba(16,102,42,0.28)] sm:px-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px]"
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#B0E9B2]/25 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" aria-hidden />

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
            <Mail className="h-3 w-3" /> Newsletter
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl text-[26px] font-bold leading-tight tracking-tight text-white sm:text-[34px]">
            Get Exclusive Loan Offers &amp; Finance Updates
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-[15px]">
            Get loan offers, EMI tips, credit card deals &amp; smart finance updates directly in your inbox.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-[0_14px_34px_rgba(0,0,0,0.15)] sm:flex-row sm:rounded-full">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
              disabled={loading}
              className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={handleSubscribe}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#14803a] to-[#0D4F20] px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg disabled:opacity-60"
            >
              {loading ? "Subscribing…" : "Subscribe"}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </div>

          {message && (
            <p
              className={`mx-auto mt-4 inline-block rounded-full px-4 py-1.5 text-sm font-medium ${
                message.type === "ok" ? "bg-white text-[#10662A]" : "bg-red-50 text-red-600"
              }`}
            >
              {message.text}
            </p>
          )}

          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-white/70">
            <Lock className="h-3.5 w-3.5" /> No spam. Only useful finance updates.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
