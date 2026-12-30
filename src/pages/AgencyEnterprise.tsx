
import React from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Users,
  Network,
  ShieldCheck,
  BarChart3,
  Globe,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  BriefcaseBusiness,
  GitBranch,
  UserRound,
  Layers3,
  ChartNoAxesCombined,
  Workflow,
  Settings2,
  Target,
  Handshake,
  ChevronRight,
} from "lucide-react";

const capabilities = [
  {
    icon: Users,
    title: "Team Management",
    desc: "Manage employees, team leaders and business partners from one organised workspace.",
  },
  {
    icon: Network,
    title: "Multi-Level Hierarchy",
    desc: "Create structured reporting relationships across branches, teams and individuals.",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    desc: "Monitor lead movement, conversion activity and business performance.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    desc: "Organise platform access according to assigned roles and responsibilities.",
  },
  {
    icon: Globe,
    title: "Digital Business Presence",
    desc: "Connect your partner website and digital presence with business workflows.",
  },
  {
    icon: Settings2,
    title: "Business Configuration",
    desc: "Discuss reporting, operational workflows and configuration for your organisation.",
  },
];

const hierarchy = [
  { title: "Admin", desc: "Organisation control", icon: Building2 },
  { title: "Branch Manager", desc: "Branch oversight", icon: Network },
  { title: "Team Leader", desc: "Team coordination", icon: Users },
  { title: "Employee", desc: "Lead handling", icon: UserRound },
  { title: "Partner", desc: "Own business activity", icon: Handshake },
];

const businessModels = [
  {
    title: "Self Business",
    subtitle: "Your individual performance",
    icon: UserRound,
    color: "bg-emerald-50 text-emerald-700",
    points: [
      "Personally sourced leads",
      "Individual follow-ups",
      "Own conversion activity",
      "Personal business reports",
    ],
  },
  {
    title: "Team Business",
    subtitle: "Your organisation's performance",
    icon: Users,
    color: "bg-purple-50 text-purple-700",
    points: [
      "Team and employee lead activity",
      "Manager-level reporting",
      "Branch-wise visibility",
      "Combined business overview",
    ],
  },
];

const setupSteps = [
  {
    number: "01",
    title: "Business Consultation",
    desc: "Discuss your organisation, goals and operating structure.",
  },
  {
    number: "02",
    title: "Structure Planning",
    desc: "Define branches, teams, roles and reporting requirements.",
  },
  {
    number: "03",
    title: "Platform Configuration",
    desc: "Review suitable CRM features and agreed configurations.",
  },
  {
    number: "04",
    title: "Team Onboarding",
    desc: "Set up your team and begin your platform onboarding.",
  },
];

const AgencyEnterprise: React.FC = () => {
  return (
    <main className="overflow-hidden bg-white text-slate-800">
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#F0FFF5] via-white to-[#F5EEFC]">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-100/60 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-9 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-3 py-1.5 text-xs font-bold text-[#10662A] shadow-sm">
              <Building2 size={15} />
              Agency & Enterprise
            </span>

            <h1 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-[#390A5D] sm:text-4xl lg:text-5xl">
              One Platform.
              <span className="block text-[#10662A]">
                Complete Business Control.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
              Bring branches, teams, employees, partners and business activities
              together with an organised financial distribution platform
              designed for growing agencies.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/partners/demo"
                className="inline-flex items-center gap-2 rounded-xl bg-[#10662A] px-5 py-3 text-sm font-bold text-white shadow-md shadow-green-900/10 transition hover:-translate-y-0.5 hover:bg-green-800"
              >
                Book Enterprise Demo <ArrowRight size={17} />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-xl border border-green-200 bg-white px-5 py-3 text-sm font-bold text-[#10662A] transition hover:bg-green-50"
              >
                Explore Plans <ChevronRight size={17} />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
              {["Team Visibility", "Structured Operations", "Business Reporting"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-green-700" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-green-200/60 to-purple-200/60 blur-xl" />

            <div className="relative rounded-2xl border border-white bg-white p-4 shadow-xl sm:p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Illustrative Interface
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-[#390A5D]">
                    Enterprise Overview
                  </h2>
                </div>
                <div className="rounded-xl bg-green-50 p-3 text-green-700">
                  <ChartNoAxesCombined size={22} />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  {
                    icon: Users,
                    label: "Team Structure",
                    value: "Organised Teams",
                    color: "bg-green-50 text-green-700",
                  },
                  {
                    icon: GitBranch,
                    label: "Hierarchy",
                    value: "Multi-Level",
                    color: "bg-purple-50 text-purple-700",
                  },
                  {
                    icon: Target,
                    label: "Lead Activity",
                    value: "Track & Manage",
                    color: "bg-blue-50 text-blue-700",
                  },
                  {
                    icon: TrendingUp,
                    label: "Reporting",
                    value: "Business Insights",
                    color: "bg-amber-50 text-amber-700",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-100 p-3.5"
                    >
                      <div className={`mb-3 inline-flex rounded-lg p-2 ${item.color}`}>
                        <Icon size={19} />
                      </div>
                      <p className="text-xs text-slate-500">{item.label}</p>
                      <p className="mt-1 text-sm font-bold text-slate-800">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#10662A] px-4 py-4 text-white">
                <div>
                  <p className="text-xs text-green-100">Unified Business Workspace</p>
                  <p className="mt-1 text-base font-bold">
                    Teams. Leads. Operations.
                  </p>
                </div>
                <Layers3 size={27} className="text-green-100" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUDIENCE */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-2.5 px-5 py-5 md:px-8 lg:justify-between">
          <p className="mr-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Built for growing financial businesses
          </p>
          {["DSA Agencies", "Financial Distributors", "Sales Teams", "Multi-Branch Businesses"].map(
            (item) => (
              <span
                key={item}
                className="rounded-full border border-slate-100 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700"
              >
                {item}
              </span>
            )
          )}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10662A]">
                Enterprise Capabilities
              </p>
              <h2 className="mt-2 text-2xl font-extrabold leading-tight text-[#390A5D] sm:text-3xl">
                Your Entire Business in One Organised Workspace
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-slate-600">
              Bring your people, workflows and business visibility together.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg hover:shadow-green-900/5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[#10662A] transition group-hover:bg-[#10662A] group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-widest text-slate-400">
                        CAPABILITY 0{index + 1}
                      </p>
                      <h3 className="mt-1 font-bold text-[#390A5D]">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HIERARCHY */}
      <section className="bg-[#F7FBF8] py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10662A]">
              Organisation Structure
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#390A5D] sm:text-3xl">
              A Clear Structure for Every Level
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Organise reporting relationships across your business. Actual
              permissions and hierarchy depend on platform configuration.
            </p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {hierarchy.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="relative">
                  <div className="h-full rounded-2xl border border-green-100 bg-white p-4 text-center shadow-sm">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-[#10662A]">
                      <Icon size={22} />
                    </div>
                    <p className="mt-3 text-[10px] font-bold tracking-widest text-green-700">
                      LEVEL 0{index + 1}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-[#390A5D]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
                  </div>
                  {index < hierarchy.length - 1 && (
                    <ArrowRight
                      size={16}
                      className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-green-700 lg:block"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELF BUSINESS / TEAM BUSINESS */}
      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10662A]">
              Business Visibility
            </p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight text-[#390A5D] sm:text-3xl">
              Understand Your Own Business and Your Team's Business
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Keep individual activity distinguishable from team operations,
              with a combined overview where reporting permissions and
              configuration allow.
            </p>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-green-100 bg-green-50 p-4">
              <div className="rounded-lg bg-white p-2.5 text-green-700">
                <Workflow size={21} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#390A5D]">
                  Clear Attribution
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Separate self-generated and team-managed activities for
                  meaningful visibility and reporting.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {businessModels.map((model) => {
              const Icon = model.icon;
              return (
                <div
                  key={model.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className={`inline-flex rounded-xl p-3 ${model.color}`}>
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#390A5D]">
                    {model.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{model.subtitle}</p>
                  <ul className="mt-4 space-y-2.5">
                    {model.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-green-700"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ONBOARDING */}
      <section className="bg-[#F7FBF8] py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10662A]">
              Enterprise Onboarding
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#390A5D] sm:text-3xl">
              From Consultation to Business Launch
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
              A guided process to understand your requirements and determine
              suitable platform configuration.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {setupSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <span className="text-3xl font-black text-green-100">
                  {step.number}
                </span>
                <h3 className="mt-3 text-sm font-bold text-[#390A5D]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-12 md:px-8 md:py-16">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-3xl bg-gradient-to-r from-[#105F2A] to-[#174D32] px-6 py-9 text-white md:px-10 md:py-12">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-green-400/20 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-green-100">
                <BriefcaseBusiness size={15} />
                Enterprise Solutions
              </span>
              <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
                Ready to Build a More Organised Distribution Business?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-green-100">
                Discuss your business structure, team requirements and suitable
                RupeeDial platform options with our team.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/partners/demo"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#10662A] transition hover:bg-green-50"
              >
                Book Enterprise Demo <ArrowRight size={17} />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="pb-6">
        <p className="mx-auto max-w-5xl px-5 text-center text-[11px] leading-5 text-slate-400">
          Features, access permissions, integrations, configuration, pricing
          and implementation timelines are subject to platform availability
          and mutually agreed scope.
        </p>
      </section>
    </main>
  );
};

export default AgencyEnterprise;
