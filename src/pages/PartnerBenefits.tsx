
import React from "react";
import { Link } from "react-router-dom";
import {
  Handshake,
  TrendingUp,
  Users,
  Globe,
  Headset,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Building2,
  BriefcaseBusiness,
  Sparkles,
  Target,
  Wallet,
  Layers3,
  ChartNoAxesCombined,
  Network,
  CircleCheck,
  ChevronRight,
  BadgeCheck,
  Laptop,
} from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Business Growth Opportunities",
    description:
      "Explore financial distribution opportunities across loan products and services through the RupeeDial partner ecosystem.",
  },
  {
    icon: Laptop,
    title: "Smart Partner CRM",
    description:
      "Organize customer enquiries, track lead progress, manage follow-ups and monitor your business pipeline.",
  },
  {
    icon: Globe,
    title: "Your Digital Identity",
    description:
      "Build your professional digital presence with a partner profile or a branded website, based on your selected plan.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Business Visibility",
    description:
      "Review lead activity, team performance and business progress through available reporting tools.",
  },
  {
    icon: Headset,
    title: "Partner Assistance",
    description:
      "Get onboarding guidance and operational assistance for your partnership journey.",
  },
  {
    icon: ShieldCheck,
    title: "Structured Operations",
    description:
      "Keep your business activities organized with centralized information and defined workflows.",
  },
];

const models = [
  {
    icon: BriefcaseBusiness,
    label: "01",
    title: "CRM Partner",
    subtitle: "For individuals & independent professionals",
    description:
      "Start managing your financial distribution business with partner tools and lead management.",
    features: [
      "Partner profile and onboarding",
      "Lead and customer management",
      "Follow-up tracking",
      "Business activity overview",
    ],
    link: "/partner-login",
    accent: "green",
  },
  {
    icon: Globe,
    label: "02",
    title: "Digital Partner",
    subtitle: "For entrepreneurs & growing businesses",
    description:
      "Create your own digital financial business identity with a branded website and connected CRM.",
    features: [
      "Partner-branded website",
      "Custom domain options",
      "Connected lead management",
      "Digital business presence",
    ],
    link: "/partners/digital",
    accent: "purple",
    featured: true,
  },
  {
    icon: Building2,
    label: "03",
    title: "Agency & Enterprise",
    subtitle: "For agencies, teams & organizations",
    description:
      "Build structured operations for multiple team members, locations and business units.",
    features: [
      "Team and hierarchy management",
      "Multi-user business workflows",
      "Centralized lead visibility",
      "Scalable business operations",
    ],
    link: "/partners/agency",
    accent: "blue",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose Your Model",
    text: "Select the partnership model that matches your business goals.",
  },
  {
    number: "02",
    title: "Connect With Us",
    text: "Discuss your requirements, onboarding and available services.",
  },
  {
    number: "03",
    title: "Complete Onboarding",
    text: "Submit the required details and complete applicable verification.",
  },
  {
    number: "04",
    title: "Build Your Business",
    text: "Start managing enquiries and grow through your selected platform.",
  },
];

const PartnerBenefits: React.FC = () => {
  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#f5fbf6]">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-green-200/30 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-purple-200/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-2 lg:gap-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-[#10662A] shadow-sm">
              <Sparkles size={16} />
              RupeeDial Partner Network
            </div>

            <h1 className="mt-5 text-4xl font-black leading-[1.12] tracking-tight text-[#31094f] sm:text-5xl lg:text-[56px]">
              Build Your
              <span className="block text-[#10662A]">
                Financial Business.
              </span>
              <span className="block">Grow Digitally.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
              More than a partnership. Get digital tools, structured lead
              management and business support to help build your financial
              distribution journey with RupeeDial.
            </p>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/partner-login"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#10662A] px-7 py-4 font-bold text-white shadow-lg shadow-green-900/15 transition hover:-translate-y-1 hover:bg-green-800"
              >
                Become a Partner
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/partners/demo"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-[#31094f] transition hover:border-green-300 hover:bg-green-50"
              >
                Book a Demo
                <Laptop size={18} />
              </Link>
            </div>
                          
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <CircleCheck size={17} className="text-green-700" />
                Multiple Partnership Models
              </span>
              <span className="flex items-center gap-2">
                <CircleCheck size={17} className="text-green-700" />
                Digital Business Tools
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-green-200/50 via-transparent to-purple-200/50 blur-2xl" />

            <div className="relative rounded-[24px] border border-white bg-white p-5 shadow-2xl shadow-green-900/10 md:p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Partner Workspace
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#31094f]">
                    Business Overview
                  </h3>
                </div>

                <div className="rounded-xl bg-green-50 p-3 text-green-700">
                  <ChartNoAxesCombined size={24} />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#f5fbf6] p-5">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Users size={17} />
                    Lead Management
                  </div>
                  <div className="mt-4 text-xl font-bold text-[#10662A]">
                    Organized
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Track your enquiries
                  </p>
                </div>

                <div className="rounded-2xl bg-purple-50 p-5">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Globe size={17} />
                    Digital Presence
                  </div>
                  <div className="mt-4 text-xl font-bold text-purple-800">
                    Connected
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Online business identity
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-slate-100 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      Partnership Journey
                    </p>
                    <p className="mt-1 font-bold text-[#31094f]">
                      From onboarding to operations
                    </p>
                  </div>
                  <BadgeCheck className="text-green-700" size={25} />
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    "Partner onboarding",
                    "Customer enquiries",
                    "Lead follow-ups",
                    "Business monitoring",
                  ].map((item, index) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-800">
                        0{index + 1}
                      </div>
                      <span className="text-sm font-medium text-slate-700">
                        {item}
                      </span>
                      <div className="ml-auto">
                        <CheckCircle2 size={17} className="text-green-600" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#10662A] p-5 text-white">
                <div className="rounded-xl bg-white/15 p-3">
                  <Handshake size={23} />
                </div>
                <div>
                  <p className="font-bold">Your Business. Your Journey.</p>
                  <p className="mt-1 text-sm text-green-100">
                    Explore the right partnership model.
                  </p>
                </div>
                <ArrowRight className="ml-auto" size={20} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-7 md:grid-cols-3 md:px-10">
          {[
            {
              icon: Network,
              title: "Partner Ecosystem",
              text: "A structured way to explore financial distribution.",
            },
            {
              icon: Laptop,
              title: "Digital Infrastructure",
              text: "Tools and online presence options for your business.",
            },
            {
              icon: Target,
              title: "Business Management",
              text: "Organize customer enquiries and operational activity.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800">
                  <Icon size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-[#31094f]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              The Partner Advantage
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight text-[#31094f] md:text-4xl">
              Everything you need to
              <span className="text-green-700"> manage and grow.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              Designed to support individuals, digital entrepreneurs and
              established agencies with tools that help simplify business
              management.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 md:p-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-800 transition group-hover:bg-[#10662A] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <div className="mt-5 flex items-start justify-between">
                    <h3 className="text-xl font-bold text-[#31094f]">
                      {benefit.title}
                    </h3>
                    <span className="text-sm font-semibold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-4 leading-7 text-slate-600">
                    {benefit.description}
                  </p>

                  <div className="mt-4 h-1 w-12 rounded-full bg-green-200 transition-all group-hover:w-20 group-hover:bg-green-700" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP MODELS */}
      <section className="bg-[#f7faf8] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Find Your Fit
            </p>

            <h2 className="mt-4 text-3xl font-black text-[#31094f] md:text-4xl">
              One Network.
              <span className="block text-green-700">
                Three Ways to Build.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600">
              Whether you work independently, want your own branded digital
              platform or manage a team, explore the model that aligns with
              your business.
            </p>
          </div>

          <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
            {models.map((model) => {
              const Icon = model.icon;
              const featured = model.featured;

              return (
                <article
                  key={model.title}
                  className={`relative flex flex-col rounded-[28px] border bg-white p-5 transition hover:-translate-y-1 hover:shadow-xl md:p-6 ${
                    featured
                      ? "border-green-600 shadow-xl shadow-green-900/10 lg:-translate-y-3"
                      : "border-slate-200 shadow-sm"
                  }`}
                >
                  {featured && (
                    <div className="absolute -top-4 left-7 rounded-full bg-[#10662A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                      Digital Growth
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                        featured
                          ? "bg-green-100 text-green-800"
                          : "bg-slate-100 text-[#31094f]"
                      }`}
                    >
                      <Icon size={27} />
                    </div>

                    <span className="text-3xl font-black text-slate-200">
                      {model.label}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-black text-[#31094f]">
                    {model.title}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-green-800">
                    {model.subtitle}
                  </p>

                  <p className="mt-5 min-h-[72px] leading-7 text-slate-600">
                    {model.description}
                  </p>

                  <div className="my-5 h-px bg-slate-100" />

                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    What you can explore
                  </p>

                  <ul className="mt-5 space-y-3">
                    {model.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-green-700"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={model.link}
                    className={`mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 font-bold transition ${
                      featured
                        ? "mt-4 bg-[#10662A] text-white hover:bg-green-800"
                        : "mt-4 border border-slate-200 text-[#31094f] hover:border-green-300 hover:bg-green-50"
                    }`}
                  >
                    Explore Partnership
                    <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>

          <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-6 text-slate-500">
            Features, setup requirements, pricing and availability depend on
            the selected plan and agreed scope.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
                Getting Started
              </p>

              <h2 className="mt-4 text-3xl font-black leading-tight text-[#31094f] md:text-4xl">
                Your partnership journey,
                <span className="text-green-700"> made simple.</span>
              </h2>

              <p className="mt-4 text-base leading-7 text-slate-600">
                A clear onboarding journey helps you understand the model,
                requirements and next steps before you get started.
              </p>

              <Link
                to="/partners/demo"
                className="mt-5 inline-flex items-center gap-3 font-bold text-green-800 hover:text-green-950"
              >
                Discuss your requirements
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="space-y-3">
            {steps.map((step) => (
                <div
                  key={step.number}
                  className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-green-200 hover:bg-green-50/40 md:p-5"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#10662A] text-base font-black text-white">
                    {step.number}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-base font-bold text-[#31094f] md:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      {step.text}
                    </p>
                  </div>

                  <ChevronRight
                    className="mt-2 shrink-0 text-slate-300 transition group-hover:text-green-700"
                    size={22}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT / TRUST SECTION */}
      <section className="border-y border-green-100 bg-[#f5fbf6] py-7 md:py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-800">
              <ShieldCheck size={17} />
              A Structured Partner Ecosystem
            </div>

            <h2 className="mt-4 text-3xl font-black leading-tight text-[#31094f] md:text-4xl">
              Build with clarity.
              <span className="block text-green-700">
                Operate with confidence.
              </span>
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-slate-600">
              RupeeDial provides a platform to explore financial distribution
              opportunities and organize your business. Product approvals,
              lender decisions and disbursements remain subject to the
              respective financial institution's policies.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Wallet,
                title: "Business Tracking",
                text: "Keep visibility over enquiries and activity.",
              },
              {
                icon: Layers3,
                title: "Flexible Models",
                text: "Explore individual, digital and agency options.",
              },
              {
                icon: Headset,
                title: "Guided Onboarding",
                text: "Understand requirements before proceeding.",
              },
              {
                icon: BadgeCheck,
                title: "Defined Scope",
                text: "Know what is included in your selected plan.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-green-100 bg-white p-6"
                >
                  <Icon size={25} className="text-green-800" />
                  <h3 className="mt-4 font-bold text-[#31094f]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-12 md:px-10 md:py-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[24px] bg-[#10662A] px-7 py-14 text-white md:px-16 md:py-20">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[50px] border-white/5" />
          <div className="absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-green-50">
                <Handshake size={17} />
                Let's Build Together
              </div>

              <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
                Ready to take your
                <span className="block text-green-200">
                  partner business forward?
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-green-50/90">
                Connect with our team, explore available plans and discover
                the right setup for your business.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Link
                to="/partners"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-[#10662A] transition hover:bg-green-50"
              >
                Become a Partner
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/partners/demo"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Book a Demo
              </Link>

              <Link
                to="/pricing"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-green-100 hover:text-white"
              >
                View Partner Pricing
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <p className="text-center text-xs leading-6 text-slate-400">
            Partnership eligibility, features, website setup, domain services,
            pricing and support are subject to selected plan, availability
            and written agreement. RupeeDial facilitates access to financial
            distribution opportunities; loan approval and lending decisions
            are made by respective lenders.
          </p>
        </div>
      </section>
    </main>
  );
};

export default PartnerBenefits;
