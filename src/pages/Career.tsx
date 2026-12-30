import React, { useEffect, useState } from "react";
import { apiUrl } from "../config/api";
import jsPDF from "jspdf";

interface CareerForm {
  name: string;
  mobile: string;
  email: string;
  position: string;
  experience: string;
  city: string;
  message: string;
  resume?: File;
  currentCompanyRole?: string;
  noticePeriod?: string;
  expectedSalary?: string;
  source?: string;
  workMode?: string;
}

const emptyForm: CareerForm = {
  name: "",
  mobile: "",
  email: "",
  position: "",
  experience: "",
  city: "",
  message: "",
  currentCompanyRole: "",
  noticePeriod: "",
  expectedSalary: "",
  source: "",
  workMode: "",
};

const WORK_MODES = [
  { value: "Work from anywhere", hint: "CRM, from any city" },
  { value: "Hybrid", hint: "Some days in office" },
  { value: "Regular", hint: "Full time, New Delhi office" },
];

const jobs = [
  {
    title: "Sales Executive – Personal / Business Loan",
    track: "Field / Tele sales",
    tag: "Incentive based",
    place: "Delhi NCR",
    experience: "0 – 3 years",
    pay: "Fixed + incentives",
    points: [
      "Generate leads for personal loan, business loan, home loan and LAP.",
      "Explain product features and documentation to customers.",
      "Coordinate with banks and the internal team for login and disbursal.",
    ],
    skills: ["Graduates / undergraduates can apply"],
  },
  {
    title: "Telecaller – Loan Enquiry",
    track: "Inbound and outbound calling",
    tag: "Fresher friendly",
    place: "New Delhi",
    experience: "Fresher / experienced",
    pay: "Full time",
    points: [
      "Call customers who have enquired for loans on the phone or website.",
      "Fix appointments for the sales team and keep follow-ups.",
      "Update call status in the CRM and share daily reports.",
    ],
    skills: ["Good communication", "Basic computer knowledge"],
  },
  {
    title: "Back Office / Operations Executive",
    track: "Loan operations / documentation",
    tag: "Experienced",
    place: "New Delhi",
    experience: "1 – 4 years",
    pay: "Full time",
    points: [
      "Login customer files with banks and NBFCs.",
      "Check documents and coordinate queries and approvals.",
      "Maintain MIS and support the sales team till disbursal.",
    ],
    skills: ["Loan or finance experience preferred"],
  },
  {
    title: "Digital Marketing Executive",
    track: "Performance and content",
    tag: "Growth role",
    place: "New Delhi",
    experience: "0 – 3 years",
    pay: "Full time",
    points: [
      "Run campaigns for loan and partner leads on Google, Meta and WhatsApp.",
      "Write posts, landing-page copy and creatives for RupeeDial products.",
      "Track leads, cost and enquiries, and share a simple weekly report.",
    ],
    skills: ["Meta or Google ads", "Content writing", "Basic analytics"],
  },
];

const CareerPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submitted, setSubmitted] = useState<CareerForm | null>(null);
  const [referenceId, setReferenceId] = useState("");
  const [form, setForm] = useState<CareerForm>(emptyForm);

  useEffect(() => {
    document.title = "Careers at RupeeDial | Sales, Operations & Digital Marketing";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "Apply for sales, telecalling, operations and digital marketing roles at RupeeDial in New Delhi. No placement fee."
    );
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://rupeedial.com/career");
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "mobile" ? value.replace(/\D/g, "").slice(0, 10) : value }));
  };

  const applyFor = (title: string) => {
    setSubmitted(null);
    setForm((prev) => ({ ...prev, position: title }));
    document.getElementById("career-apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    if (form.name.trim().length < 3) {
      setErrorMessage("Enter a full name of at least 3 characters.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setErrorMessage("Enter a valid 10-digit mobile number.");
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMessage("Enter a valid email address.");
      return;
    }
    if (!form.position) {
      setErrorMessage("Select the position you are applying for.");
      return;
    }
    if (!WORK_MODES.some((mode) => mode.value === form.workMode)) {
      setErrorMessage("Choose how you want to work.");
      return;
    }
    if (!form.resume) {
      setErrorMessage("Upload your resume.");
      return;
    }
    const ext = form.resume.name.split(".").pop()?.toLowerCase();
    if (!ext || !["pdf", "doc", "docx"].includes(ext)) {
      setErrorMessage("Resume must be a PDF, DOC or DOCX file.");
      return;
    }
    if (form.resume.size > 2 * 1024 * 1024) {
      setErrorMessage("Resume must be under 2 MB.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name.trim());
      formData.append("mobile", form.mobile);
      formData.append("email", form.email.trim());
      formData.append("position", form.position);
      formData.append("experience", form.experience);
      formData.append("city", form.city);
      formData.append("message", form.message);
      formData.append("resume", form.resume);
      formData.append("currentCompanyRole", form.currentCompanyRole || "");
      formData.append("noticePeriod", form.noticePeriod || "");
      formData.append("expectedSalary", form.expectedSalary || "");
      formData.append("source", form.source || "");
      formData.append("workMode", form.workMode || "");

      const res = await fetch(apiUrl("career/apply"), { method: "POST", body: formData });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success || !data?.referenceId) {
        throw new Error(data?.message || "Failed to submit");
      }
      setReferenceId(data.referenceId);
      setSubmitted({ ...form, name: form.name.trim(), email: form.email.trim() });
      setForm(emptyForm);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  function downloadApplicationSlip() {
    if (!submitted) return;
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text("RUPEEDIAL – CAREER APPLICATION", 105, 20, { align: "center" });
    doc.setFontSize(10);
    const lines = [
      `Reference ID: ${referenceId}`,
      `Name: ${submitted.name}`,
      `Mobile: ${submitted.mobile}`,
      `Email: ${submitted.email || "-"}`,
      `Position: ${submitted.position}`,
      `Work mode: ${submitted.workMode || "-"}`,
      `City: ${submitted.city || "-"}`,
      `Experience: ${submitted.experience || "Fresher"} years`,
      `Current role: ${submitted.currentCompanyRole || "-"}`,
      `Notice period: ${submitted.noticePeriod || "-"} days`,
      `Expected salary: ${submitted.expectedSalary || "-"}`,
      `Source: ${submitted.source || "-"}`,
    ];
    lines.forEach((line, index) => doc.text(line, 14, 35 + index * 7));
    doc.setFontSize(9);
    doc.text(
      "This is a system-generated acknowledgement. HR will contact you if your profile is shortlisted. RupeeDial does not charge a job fee.",
      14,
      120,
      { maxWidth: 180 }
    );
    doc.save("RupeeDial_Career_Application.pdf");
  }

  const field = "w-full rounded-xl border border-[#d7ead4] bg-white px-3 py-2 text-sm text-[#14281c] outline-none focus:border-[#10662A]";

  return (
    <div className="bg-[#f7f5f0] text-[#14281c]">
      <section className="border-b border-[#e7e1d6] bg-[#f4f1ea]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_0.8fr] lg:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0f6b34]">Careers</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Build your career with RupeeDial</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#3d4652]">
              RupeeDial works with banks and NBFCs on loans, cards and insurance. We hire people for sales, calling, operations and digital marketing in New Delhi.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-[#0f6b34]">
              {["New Delhi", "No placement fee", "Sales, ops and marketing"].map((item) => (
                <span key={item} className="rounded-full bg-[#e8f6ee] px-3 py-1">{item}</span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 rounded-[28px] border border-[#d7ead4] bg-white p-5">
            {[
              ["Open roles", String(jobs.length)],
              ["Office", "New Delhi"],
              ["Work", "Loans and insurance"],
              ["Fee", "None"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[11px] uppercase tracking-wide text-[#6b7280]">{label}</p>
                <p className="mt-1 text-lg font-semibold">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div>
          <h2 className="text-2xl font-bold">Open roles</h2>
          <p className="mt-1 text-sm text-[#5c6570]">Choose a role and the application form will use that title.</p>
          <div className="mt-5 space-y-4">
            {jobs.map((job) => (
              <article key={job.title} className="rounded-[28px] border border-[#d7ead4] bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold">{job.title}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#0f6b34]">{job.track}</p>
                  </div>
                  <span className="rounded-full bg-[#e8f6ee] px-2.5 py-1 text-[11px] font-semibold text-[#0f6b34]">{job.tag}</span>
                </div>
                <p className="mt-3 text-xs text-[#5c6570]">{job.place} · {job.experience} · {job.pay}</p>
                <ul className="mt-3 space-y-1.5 text-sm leading-6 text-[#3d4652]">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-[#f3faf5] px-2.5 py-1 text-[11px] font-medium text-[#0f6b34]">{skill}</span>
                  ))}
                </div>
                <button type="button" onClick={() => applyFor(job.title)} className="mt-4 rounded-full bg-[#10662A] px-4 py-2 text-sm font-semibold text-white">
                  Apply for this role
                </button>
              </article>
            ))}
          </div>

          <section className="mt-6 rounded-[28px] bg-[#f3faf5] p-5">
            <h2 className="font-bold">Why work with RupeeDial</h2>
            <ul className="mt-3 space-y-1.5 text-sm leading-6 text-[#3d4652]">
              <li>Work with banks and NBFCs across loan products.</li>
              <li>Incentive on sales performance, plus a fixed pay where the role has one.</li>
              <li>Training on products, compliance and the tools you will use.</li>
              <li>A path toward team lead or manager for people who stay and perform.</li>
              <li>RupeeDial does not charge any registration or placement fee.</li>
            </ul>
          </section>
        </div>

        <div id="career-apply" className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[28px] border border-[#d7ead4] bg-white p-5 shadow-[0_16px_40px_rgba(16,102,42,0.06)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0f6b34]">Apply</p>
            <h2 className="mt-1 text-xl font-bold">Share your profile</h2>
            <p className="mt-1 text-xs text-[#5c6570]">HR contacts you only if the profile is shortlisted.</p>

            {submitted ? (
              <div className="mt-4 rounded-2xl bg-[#f3faf5] p-4 text-center">
                <h3 className="font-semibold text-[#0f6b34]">Application submitted</h3>
                <p className="mt-1 text-sm">Reference ID: <strong>{referenceId}</strong></p>
                <p className="mt-1 text-xs text-[#5c6570]">{submitted.name} · {submitted.position}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button type="button" onClick={downloadApplicationSlip} className="rounded-full border border-[#b7dcc4] px-4 py-2 text-sm font-semibold text-[#0f6b34]">
                    Download slip
                  </button>
                  <button type="button" onClick={() => setSubmitted(null)} className="rounded-full bg-[#10662A] px-4 py-2 text-sm font-semibold text-white">
                    Apply again
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={(e) => void handleSubmit(e)} className="mt-4 space-y-3" noValidate>
                <label className="block text-xs font-medium">Full name *
                  <input name="name" value={form.name} onChange={handleChange} className={`${field} mt-1`} placeholder="Your full name" />
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs font-medium">Mobile number *
                    <input name="mobile" value={form.mobile} onChange={handleChange} inputMode="numeric" className={`${field} mt-1`} placeholder="10-digit mobile" />
                  </label>
                  <label className="block text-xs font-medium">Email ID
                    <input name="email" type="email" value={form.email} onChange={handleChange} className={`${field} mt-1`} placeholder="Optional" />
                  </label>
                </div>
                <label className="block text-xs font-medium">Position applying for *
                  <select name="position" value={form.position} onChange={handleChange} className={`${field} mt-1`}>
                    <option value="">Select position</option>
                    {jobs.map((job) => <option key={job.title} value={job.title}>{job.title}</option>)}
                    <option value="Other">Other</option>
                  </select>
                </label>
                <div>
                  <p className="text-xs font-medium">How do you want to work? *</p>
                  <div className="mt-1 grid gap-2">
                    {WORK_MODES.map((mode) => (
                      <button
                        key={mode.value}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, workMode: mode.value }))}
                        className={`rounded-xl border px-3 py-2 text-left ${form.workMode === mode.value ? "border-[#10662A] bg-[#E8F7EC]" : "border-[#d7ead4] bg-white"}`}
                      >
                        <span className="block text-sm font-semibold text-[#14281c]">{mode.value}</span>
                        <span className="block text-[11px] text-[#5c6570]">{mode.hint}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs font-medium">Current company / role
                    <input name="currentCompanyRole" value={form.currentCompanyRole} onChange={handleChange} className={`${field} mt-1`} placeholder="e.g. Executive at a DSA" />
                  </label>
                  <label className="block text-xs font-medium">Notice period (days)
                    <input name="noticePeriod" type="number" min={0} value={form.noticePeriod} onChange={handleChange} className={`${field} mt-1`} placeholder="e.g. 30" />
                  </label>
                  <label className="block text-xs font-medium">Expected salary / month
                    <input name="expectedSalary" type="number" min={0} value={form.expectedSalary} onChange={handleChange} className={`${field} mt-1`} placeholder="e.g. 25000" />
                  </label>
                  <label className="block text-xs font-medium">How did you hear about us?
                    <select name="source" value={form.source} onChange={handleChange} className={`${field} mt-1`}>
                      <option value="">Select source</option>
                      <option value="Website">Website</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Instagram">Instagram</option>
                      <option value="Reference">Employee reference</option>
                      <option value="Walk-in">Walk-in</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                  <label className="block text-xs font-medium">Total experience (years)
                    <input name="experience" type="number" min={0} value={form.experience} onChange={handleChange} className={`${field} mt-1`} placeholder="e.g. 2" />
                  </label>
                  <label className="block text-xs font-medium">Preferred job location
                    <input name="city" value={form.city} onChange={handleChange} className={`${field} mt-1`} placeholder="e.g. New Delhi" />
                  </label>
                </div>
                <label className="block text-xs font-medium">Brief profile / message
                  <textarea name="message" rows={3} value={form.message} onChange={handleChange} className={`${field} mt-1`} placeholder="Your work, tools you use, and when you can join" />
                </label>
                <label className="block text-xs font-medium">Upload resume (PDF / DOC, max 2 MB) *
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    className={`${field} mt-1`}
                    onChange={(e) => setForm((prev) => ({ ...prev, resume: e.target.files?.[0] }))}
                  />
                  {form.resume ? <span className="mt-1 block text-[11px] text-[#0f6b34]">{form.resume.name}</span> : null}
                </label>
                <label className="flex items-start gap-2 text-xs text-[#5c6570]">
                  <input type="checkbox" required className="mt-0.5" />
                  I authorize RupeeDial to contact me by call, SMS, WhatsApp or email about this job application.
                </label>
                {errorMessage ? <p className="text-xs font-medium text-red-700">{errorMessage}</p> : null}
                <button type="submit" disabled={loading} className="w-full rounded-full bg-[#10662A] py-2.5 text-sm font-semibold text-white disabled:opacity-60">
                  {loading ? "Submitting…" : "Submit application"}
                </button>
                <p className="text-[11px] text-[#6b7280]">
                  Or email your CV to <a href="mailto:careers@rupeedial.com" className="font-semibold text-[#0f6b34]">careers@rupeedial.com</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </main>

      <section className="border-t border-[#e7e1d6] bg-[#f4f1ea] py-8">
        <div className="mx-auto grid max-w-6xl gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
          <details className="rounded-2xl bg-white p-4">
            <summary className="cursor-pointer font-semibold">How can I apply?</summary>
            <p className="mt-2 text-sm text-[#3d4652]">Use the form on this page or email your resume to careers@rupeedial.com.</p>
          </details>
          <details className="rounded-2xl bg-white p-4">
            <summary className="cursor-pointer font-semibold">Does RupeeDial charge a job fee?</summary>
            <p className="mt-2 text-sm text-[#3d4652]">No. There is no registration fee and no placement fee.</p>
          </details>
        </div>
      </section>
    </div>
  );
};

export default CareerPage;
