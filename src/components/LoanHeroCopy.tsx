import { CheckCircle } from "lucide-react";

export function LoanHeroCopy({
  badge,
  title,
  description,
  points,
  notes,
  chips,
  context,
}: {
  badge: string;
  title: string;
  description: string;
  points: string[];
  notes?: { charges?: string; credit?: string; call?: string };
  chips?: string[];
  context?: string;
}) {
  return (
    <div>
      <span className="inline-flex items-center rounded-full border border-[#d8efe6] bg-white px-3 py-1 text-xs font-semibold text-[#10662A]">
        {badge}
      </span>
      <h1 className="mb-3 mt-4 text-3xl font-extrabold leading-tight text-[#390A5D] md:text-5xl">{title}</h1>
      <p className="mb-6 max-w-lg leading-relaxed text-[#390A5D]">{description}</p>
      <ul className="max-w-lg space-y-3 text-sm text-[#390A5D]">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-2">
            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#10662A]" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#390A5D]">
        {(chips ?? [notes?.charges ?? "✔ Fees are on the lender letter", "✔ Enquiry only", "✔ Call time is not fixed"]).map((chip) => (
          <span key={chip}>{chip}</span>
        ))}
      </div>
      <ul className="mt-4 space-y-2 text-left text-xs text-[#390A5D]">
        <li className="flex items-start gap-2">
          <span>🔒</span>
          <span>{notes?.credit ?? "A lender decides whether its credit check affects your score."}</span>
        </li>
        <li className="flex items-start gap-2">
          <span>⏱️</span>
          <span>{notes?.call ?? "A specialist calls after you apply. The time is not fixed."}</span>
        </li>
        <li className="flex items-start gap-2 text-[11px] leading-relaxed text-[#390A5D]">
          <span>📜</span>
          <span>By submitting this form, you agree to be contacted by RupeeDial and its partner banks/NBFCs for loan assistance as per our privacy policy.</span>
        </li>
      </ul>
      {context ? <p className="mt-4 max-w-lg text-xs leading-relaxed text-slate-500">{context}</p> : null}
      <a href="/expert" className="mt-6 inline-flex items-center justify-center rounded-full border border-[#cfe6d6] bg-white px-6 py-3 text-sm font-semibold text-[#10662A]">
        Talk to Loan Expert
      </a>
    </div>
  );
}
