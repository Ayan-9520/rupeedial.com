
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  LayoutDashboard,
  Users2,
  BarChart3,
  ShieldCheck,
  Sparkles,
  Phone,
  Building2,
  CalendarDays,
  Headset,
  ChevronRight,
  BriefcaseBusiness,
  Target,
  Workflow,
} from "lucide-react";

const capabilities = [
  {
    icon: LayoutDashboard,
    title: "Partner CRM",
    desc: "Manage leads, follow-ups and applications in one workspace.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: Globe2,
    title: "Digital Website",
    desc: "Build your own branded financial distribution presence.",
    color: "bg-purple-50 text-purple-700",
  },
  {
    icon: Users2,
    title: "Team Management",
    desc: "Organise employees, sales teams and partner hierarchy.",
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: BarChart3,
    title: "Business Insights",
    desc: "Track performance, lead progress and business reporting.",
    color: "bg-amber-50 text-amber-700",
  },
];

const consultationBenefits = [
  {
    icon: CalendarDays,
    title: "Personalised Discussion",
    desc: "Walk through the platform and your business requirements.",
  },
  {
    icon: Target,
    title: "Choose Your Model",
    desc: "Explore CRM Partner, Digital Partner or Agency Enterprise.",
  },
  {
    icon: Headset,
    title: "Partner Assistance",
    desc: "Understand setup, onboarding and available next steps.",
  },
];

const PartnerDemo: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    email: "",
    plan: "Digital Partner",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Connect this handler to your backend / CRM API.
    console.log("Partner demo enquiry:", form);
    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-white text-slate-800">
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#F0FFF5] via-white to-[#F5EEFC]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-9 px-5 py-11 md:px-8 md:py-16 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-3 py-1.5 text-xs font-bold text-[#10662A] shadow-sm">
              <Sparkles size={15} />
              RUPEEDIAL PARTNER PLATFORM
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#390A5D] sm:text-4xl lg:text-5xl">
              See How Your
              <span className="block text-[#10662A]">
                Business Can Grow
              </span>
              With RupeeDial
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
              Discover a smarter way to manage your financial distribution
              business with partner CRM, digital websites, lead management
              and team operations in one connected platform.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "Personalised walkthrough",
                "Explore features",
                "Discuss requirements",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-100 bg-white px-3 py-2 text-xs font-medium text-slate-700"
                >
                  <CheckCircle2 size={14} className="text-[#10662A]" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#demo-form"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10662A] px-5 py-3 text-sm font-bold text-white shadow-md shadow-green-900/10 transition hover:-translate-y-0.5 hover:bg-green-800"
              >
                Schedule Your Demo
                <ArrowRight size={17} />
              </a>

              <Link
                to="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-200 bg-white px-5 py-3 text-sm font-bold text-[#10662A] transition hover:bg-green-50"
              >
                Explore Plans
                <ChevronRight size={17} />
              </Link>
            </div>

            <div className="mt-7 flex items-start gap-3 border-t border-green-100 pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#10662A] shadow-sm">
                <Headset size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Need help choosing a solution?
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Share your business requirements and explore suitable options.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT - PLATFORM PREVIEW */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-green-200/60 to-purple-200/60 blur-2xl" />

            <div className="relative rounded-2xl border border-white bg-white p-4 shadow-xl sm:p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    RUPEEDIAL PLATFORM
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold text-[#390A5D] sm:text-xl">
                    Your Business Workspace
                  </h2>
                </div>

                <div className="rounded-xl bg-green-50 p-3 text-[#10662A]">
                  <Building2 size={22} />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {capabilities.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-100 bg-white p-3.5 transition hover:-translate-y-0.5 hover:shadow-md sm:p-4"
                    >
                      <div className={`mb-3 inline-flex rounded-lg p-2 ${item.color}`}>
                        <Icon size={20} />
                      </div>

                      <h3 className="text-sm font-bold text-[#390A5D]">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-xs leading-5 text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#10662A] p-4 text-white">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold">One Connected Platform</p>
                  <p className="mt-1 text-xs text-green-100">
                    Explore solutions for your business model.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                <CheckCircle2 size={15} className="text-green-700" />
                Walkthrough tailored to your requirements
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section id="demo-form" className="scroll-mt-24 py-12 md:py-16">
        <div className="mx-auto grid max-w-[1440px] items-start gap-8 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* LEFT INFORMATION */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#10662A]">
              Let's Connect
            </span>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#390A5D] sm:text-3xl">
              Let's Find the
              <span className="block text-[#10662A]">
                Right Solution
              </span>
              for Your Business
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600">
              Tell us a little about your business. Our team can discuss
              relevant features, onboarding and available partner plans.
            </p>

            <div className="mt-6 space-y-5">
              {consultationBenefits.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[#10662A]">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-800">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 rounded-2xl border border-green-100 bg-[#F5FFF8] p-4">
              <div className="flex items-center gap-2.5 text-[#10662A]">
                <Phone size={18} />
                <span className="text-sm font-bold">
                  Prefer to speak with us?
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                Contact the RupeeDial team to discuss your partnership
                requirements and next steps.
              </p>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-xl bg-purple-50 p-4">
              <Workflow size={20} className="shrink-0 text-purple-700" />
              <p className="text-xs leading-5 text-slate-600">
                From individual partners to multi-team agencies, explore
                options that match your business goals.
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="relative" id="request-form">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-green-100 via-white to-purple-100" />

            <form
              onSubmit={handleSubmit}
              className="relative rounded-2xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#10662A]">
                    Demo Request
                  </span>
                  <h2 className="mt-3 text-xl font-extrabold text-[#390A5D] sm:text-2xl">
                    Tell Us About Your Business
                  </h2>
                  <p className="mt-1.5 text-xs leading-5 text-slate-500">
                    Complete the details below to request a discussion.
                  </p>
                </div>

                <div className="hidden rounded-xl bg-green-50 p-3 text-green-700 sm:block">
                  <BriefcaseBusiness size={22} />
                </div>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-7 text-center">
                  <CheckCircle2 size={44} className="mx-auto text-[#10662A]" />

                  <h3 className="mt-3 text-xl font-bold text-[#10662A]">
                    Request Captured
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    This frontend currently shows a confirmation. Connect
                    the form to your backend or CRM to securely save the
                    enquiry and notify your team.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-sm font-semibold text-[#10662A] underline"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="demo-name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        autoComplete="name"
                        required
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-business"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Business / Agency
                      </label>
                      <input
                        id="demo-business"
                        name="business"
                        value={form.business}
                        onChange={handleChange}
                        placeholder="Business or agency name"
                        autoComplete="organization"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-phone"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="demo-phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        autoComplete="tel"
                        required
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-email"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="demo-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@business.com"
                        autoComplete="email"
                        required
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-50"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="demo-plan"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Interested In <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="demo-plan"
                      name="plan"
                      value={form.plan}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-50"
                    >
                      <option>CRM Partner</option>
                      <option>Digital Partner</option>
                      <option>Agency Enterprise</option>
                      <option>Not Sure - Need Guidance</option>
                    </select>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="demo-message"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Your Requirements
                    </label>
                    <textarea
                      id="demo-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Business type, team size, website or CRM requirements..."
                      rows={3}
                      className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-50"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#10662A] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-green-900/10 transition hover:-translate-y-0.5 hover:bg-green-800"
                  >
                    Request My Demo
                    <ArrowRight size={17} />
                  </button>

                  <p className="mt-3 text-center text-[11px] leading-5 text-slate-500">
                    By submitting, you agree RupeeDial may contact you
                    regarding your enquiry.
                  </p>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-gradient-to-r from-[#10662A] to-[#174D32] py-10 text-white md:py-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-5 px-5 md:px-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-green-200">
              Your Next Step
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Build Your Partner Business with RupeeDial
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-green-100">
              Explore the platform, discuss your requirements and find
              a partnership model that suits your business.
            </p>
          </div>

          <Link
            to="/partners"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#10662A] transition hover:bg-green-50"
          >
            Become a Partner
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default PartnerDemo;
