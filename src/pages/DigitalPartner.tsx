
import React from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Monitor,
  Users,
  Palette,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  LayoutDashboard,
  Smartphone,
  ChartNoAxesCombined,
  Headset,
  MousePointerClick,
  Wallet,
  Building2,
  CircleHelp,
  BadgeCheck,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Your Own Partner Website",
    description:
      "Build a professional online presence with your business identity, partner branding and domain options.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: LayoutDashboard,
    title: "Connected CRM Dashboard",
    description:
      "Organize customer enquiries, manage follow-ups and monitor your business pipeline from one workspace.",
    color: "bg-violet-50 text-violet-700",
  },
  {
    icon: Users,
    title: "Lead Management",
    description:
      "Keep enquiries organized and track customer opportunities through your business workflow.",
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: Palette,
    title: "Business Branding",
    description:
      "Present your business professionally with branding and website customization options.",
    color: "bg-amber-50 text-amber-700",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Business Insights",
    description:
      "Review lead activity, follow-up performance and business progress through available reports.",
    color: "bg-rose-50 text-rose-700",
  },
  {
    icon: Headset,
    title: "Partner Assistance",
    description:
      "Get onboarding and platform assistance according to your selected partner plan.",
    color: "bg-cyan-50 text-cyan-700",
  },
];

const steps = [
  {
    number: "01",
    title: "Register Your Business",
    description:
      "Submit partner details and complete the required onboarding process.",
  },
  {
    number: "02",
    title: "Discuss Requirements",
    description:
      "Choose branding, domain and website requirements with our team.",
  },
  {
    number: "03",
    title: "Website & CRM Setup",
    description:
      "Configure your approved website experience and CRM access.",
  },
  {
    number: "04",
    title: "Launch Your Business",
    description:
      "Start promoting your digital presence and managing enquiries.",
  },
];

const faqs = [
  {
    question: "What is a RupeeDial Digital Partner?",
    answer:
      "A Digital Partner can access an online business presence and connected lead-management tools based on the selected plan and approved setup.",
  },
  {
    question: "Can I use my own domain name?",
    answer:
      "Custom-domain availability, configuration and related charges depend on the selected plan and domain requirements.",
  },
  {
    question: "Will I get CRM access?",
    answer:
      "CRM access and available features are provided according to your selected partner package.",
  },
  {
    question: "Are setup and subscription charges included?",
    answer:
      "Setup fees, domain charges, recurring subscription and customization are confirmed in your selected plan and written agreement.",
  },
  {
    question: "Does RupeeDial guarantee loan approval?",
    answer:
      "No. Loan eligibility, approval, terms and disbursement are decided by the respective lender.",
  },
];

const DigitalPartner: React.FC = () => {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-800">

      {/* HERO */}
      <section className="relative border-b border-green-100 bg-gradient-to-br from-[#effaf2] via-white to-[#f4f0fb]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:py-11">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-100 bg-white px-3 py-1.5 text-[11px] font-bold text-[#10662A] shadow-sm">
              <Globe size={14} />
              RUPEEDIAL DIGITAL PARTNER
            </span>

            <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.12] tracking-tight text-[#35105d] sm:text-4xl lg:text-[44px]">
              Build Your Own
              <span className="block text-[#10662A]">
                Digital Finance Business
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-[15px]">
              Bring your financial distribution business online with
              a branded website, connected CRM and organized lead
              management tools—all in one digital experience.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/partners"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10662A] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-green-800"
              >
                Become a Partner
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/partners/demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#35105d] transition hover:border-green-300 hover:bg-green-50"
              >
                Book a Demo
                <MousePointerClick size={15} />
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">
              {["Partner Website", "Connected CRM", "Business Branding"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-green-700" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          {/* COMPACT DASHBOARD VISUAL */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-green-200/40 to-purple-200/30 blur-2xl" />

            <div className="relative rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-green-900/[0.06] sm:p-5">

              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-green-50 p-2.5 text-green-700">
                    <Monitor size={21} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#35105d]">
                      Partner Business Hub
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Website · CRM · Enquiries
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-[10px] font-bold text-green-700">
                  Digital
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  {
                    icon: Globe,
                    title: "Partner Website",
                    text: "Online business presence",
                    bg: "bg-emerald-50",
                    color: "text-emerald-700",
                  },
                  {
                    icon: LayoutDashboard,
                    title: "CRM Workspace",
                    text: "Lead and follow-up tools",
                    bg: "bg-violet-50",
                    color: "text-violet-700",
                  },
                  {
                    icon: Users,
                    title: "Enquiry Tracking",
                    text: "Customer opportunity flow",
                    bg: "bg-blue-50",
                    color: "text-blue-700",
                  },
                  {
                    icon: TrendingUp,
                    title: "Business Reports",
                    text: "Activity and progress",
                    bg: "bg-amber-50",
                    color: "text-amber-700",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className={`rounded-xl ${item.bg} p-4`}
                    >
                      <Icon size={21} className={item.color} />
                      <p className="mt-3 text-[13px] font-bold text-[#35105d]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-4 text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center gap-3 rounded-xl border border-green-100 bg-[#f7fff9] p-3">
                <div className="rounded-lg bg-white p-2 text-green-700 shadow-sm">
                  <Smartphone size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#35105d]">
                    Designed for modern business
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    Responsive website and digital workflow
                  </p>
                </div>
                <CheckCircle2 className="ml-auto text-green-700" size={17} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-4 px-5 py-5 sm:px-8 md:grid-cols-4 lg:px-12">
          {[
            { icon: Globe, title: "Digital Presence", text: "Online business identity" },
            { icon: LayoutDashboard, title: "CRM Tools", text: "Organized lead workflow" },
            { icon: ShieldCheck, title: "Structured Process", text: "Partner onboarding" },
            { icon: Wallet, title: "Flexible Options", text: "Business plan choices" },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex items-center gap-3">
                <div className="rounded-xl bg-green-50 p-2.5 text-green-700">
                  <Icon size={19} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#35105d]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-green-700">
              Digital Infrastructure
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#35105d] sm:text-3xl">
              More Than a Website.
              <span className="block text-[#10662A]">
                Your Business Workspace.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-6 text-slate-500">
            A professional customer-facing presence with connected
            business enquiries and follow-up tools.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-green-200 hover:shadow-lg hover:shadow-green-900/[0.04]"
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${feature.color}`}>
                  <Icon size={22} />
                </div>

                <h3 className="mt-4 text-[15px] font-bold text-[#35105d]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-[12px] leading-5 text-slate-500">
                  {feature.description}
                </p>

                <div className="mt-4 h-0.5 w-8 rounded-full bg-green-600 transition-all group-hover:w-14" />
              </article>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-green-100 bg-[#f6fbf7]">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-green-700">
                Simple Onboarding
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#35105d] sm:text-3xl">
                From Registration to Digital Launch
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-slate-500">
              A guided setup process to configure your digital business.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-green-100 bg-white p-5"
              >
                <span className="text-3xl font-black text-green-100">
                  {step.number}
                </span>
                <h3 className="mt-3 text-sm font-bold text-[#35105d]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP OPTIONS */}
      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-green-700">
            Partnership Options
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#35105d] sm:text-3xl">
            Choose Your Business Model
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Start with the tools you need and explore additional
            capabilities as your business evolves.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Users,
              title: "CRM Partner",
              label: "Manage & Grow",
              description:
                "Manage enquiries, customer follow-ups and business activity.",
              href: "/partners",
            },
            {
              icon: Globe,
              title: "Digital Partner",
              label: "Website + CRM",
              description:
                "Build a branded online presence with website and CRM options.",
              href: "/partners/digital",
              featured: true,
            },
            {
              icon: Building2,
              title: "Agency Enterprise",
              label: "Team & Scale",
              description:
                "Explore team, branch and larger business workflow requirements.",
              href: "/partners/agency",
            },
          ].map((model) => {
            const Icon = model.icon;

            return (
              <article
                key={model.title}
                className={`rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${
                  model.featured
                    ? "border-green-300 bg-[#f7fff9]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-green-50 p-3 text-green-700">
                    <Icon size={21} />
                  </div>

                  {model.featured && (
                    <span className="rounded-full bg-green-700 px-2.5 py-1 text-[10px] font-bold text-white">
                      Featured
                    </span>
                  )}
                </div>

                <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-green-700">
                  {model.label}
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-[#35105d]">
                  {model.title}
                </h3>
                <p className="mt-2 min-h-[48px] text-xs leading-5 text-slate-500">
                  {model.description}
                </p>

                <Link
                  to={model.href}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#10662A] transition hover:gap-3"
                >
                  Explore Model <ArrowRight size={14} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-slate-100 bg-[#f8faf9]">
        <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
          <div className="text-center">
            <CircleHelp className="mx-auto text-green-700" size={25} />
            <h2 className="mt-2 text-2xl font-extrabold text-[#35105d] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white px-4 py-4"
              >
                <summary className="cursor-pointer list-none text-sm font-bold text-[#35105d]">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <ChevronRight
                      size={17}
                      className="shrink-0 text-green-700 transition group-open:rotate-90"
                    />
                  </span>
                </summary>

                <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-6 text-slate-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#075b28] via-[#10662A] to-[#164d2a] px-6 py-7 text-white sm:px-9">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold">
                <BadgeCheck size={13} />
                RUPEEDIAL PARTNER NETWORK
              </span>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                Give Your Business a Digital Identity.
              </h2>

              <p className="mt-2 max-w-xl text-xs leading-5 text-green-50/90 sm:text-sm">
                Explore partner options, discuss your requirements
                and find the right setup for your business.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/partners"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-[#10662A] transition hover:bg-green-50"
              >
                Become a Partner
                <ArrowRight size={14} />
              </Link>

              <Link
                to="/partners/demo"
                className="inline-flex items-center rounded-xl border border-white/40 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/10"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <footer className="mx-auto max-w-6xl px-5 pb-7 text-center text-[10px] leading-5 text-slate-400">
        Website, domain, CRM, branding and customization features depend
        on the selected partner plan, availability and written agreement.
        Applicable setup and subscription charges may be additional.
        RupeeDial facilitates financial distribution and does not itself
        sanction loans. Loan approval and terms are determined by lenders.
      </footer>
    </main>
  );
};

export default DigitalPartner;
