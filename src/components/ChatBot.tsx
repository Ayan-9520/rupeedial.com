import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP = "917982953129";
const PHONE = "+91 79829 53129";

type BotLink = { label: string; to: string; external?: boolean };
type Msg = { role: "bot" | "user"; text: string; links?: BotLink[]; chips?: string[] };

const MAIN_CHIPS = ["Loan chahiye", "EMI calculate karo", "Eligibility check", "Documents list", "Partner banna hai", "Expert se baat"];

const LOAN_CHIPS = ["Personal Loan", "Home Loan", "Business / MSME Loan", "Loan Against Property", "Car Loan", "Education Loan", "Credit Card"];

const wa = (text: string): BotLink => ({
  label: "WhatsApp pe baat karein",
  to: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
  external: true,
});

type Product = { keys: string[]; name: string; page: string; about: string; docs: string[] };

const SALARIED = ["PAN card", "Aadhaar card", "Last 3 months salary slips", "6 months salary bank statement", "Form 16 / ITR"];
const SELF = ["PAN (individual + business)", "Aadhaar card", "Last 2–3 years ITR", "12 months current account statement", "GST returns / business proof (Udyam, shop licence)"];

const PRODUCTS: Product[] = [
  { keys: ["lap", "against property", "property loan", "mortgage"], name: "Loan Against Property", page: "/lap-loan", about: "Apni residential ya commercial property girvi rakh ke bada loan, lambi tenure aur kam EMI ke saath.", docs: [...SELF, "Property papers (sale deed, chain documents)", "Approved building plan", "Property tax receipt"] },
  { keys: ["home loan", "housing", "ghar", "flat", "house"], name: "Home Loan", page: "/home-loan", about: "Naya ghar, flat, plot + construction ya balance transfer ke liye.", docs: [...SALARIED, "Property agreement / allotment letter", "Own contribution proof"] },
  { keys: ["mudra"], name: "Mudra Loan", page: "/mudra-loan", about: "Chhote business ke liye government-backed Mudra scheme (Shishu, Kishore, Tarun).", docs: SELF },
  { keys: ["working capital", "cash credit", " cc", "overdraft", " od"], name: "Working Capital (CC / OD)", page: "/working-capital-loan", about: "Stock, debtors aur roz ke kharche ke liye CC/OD limit — jitna use karo utna byaaj.", docs: [...SELF, "Stock & debtors statement", "Audited balance sheet + P&L"] },
  { keys: ["machinery", "machine", "equipment"], name: "Machinery Loan", page: "/machinery-loan", about: "Nayi ya purani machinery kharidne ke liye term loan.", docs: [...SELF, "Machinery quotation / proforma invoice"] },
  { keys: ["cgtmse"], name: "CGTMSE Loan", page: "/cgtmse-loan", about: "Bina collateral ke MSME loan, government guarantee cover ke saath.", docs: SELF },
  { keys: ["pmegp", "subsidy"], name: "PMEGP / Subsidy Loan", page: "/pmegp-loan", about: "Naye business ke liye government subsidy wala loan.", docs: [...SELF, "Project report", "EDP training certificate (PMEGP)"] },
  { keys: ["startup", "new business", "naya business"], name: "Startup Business Loan", page: "/startup-business-loan", about: "Naye business ke liye funding options aur schemes.", docs: [...SELF, "Project report / business plan"] },
  { keys: ["business", "msme", "vyapar", "dukan", "shop"], name: "Business / MSME Loan", page: "/msme-loan", about: "Term loan, working capital, machinery, CGTMSE — business ki zaroorat ke hisaab se.", docs: [...SELF, "Audited balance sheet + P&L (2–3 years)", "Existing loan details"] },
  { keys: ["credit card"], name: "Credit Card", page: "/credit-cards", about: "Aapke kharch ke hisaab se sahi credit card compare karein.", docs: ["PAN card", "Aadhaar card", "Salary slip / ITR"] },
  { keys: ["car ", "car loan", "auto", "vehicle", "gaadi", "bike"], name: "Car / Auto Loan", page: "/auto-loan", about: "Nayi ya used car ke liye loan.", docs: [...SALARIED, "Dealer quotation"] },
  { keys: ["education", "study", "student", "padhai", "abroad"], name: "Education Loan", page: "/education-loan", about: "India ya abroad padhai ke liye — fees, hostel, travel.", docs: ["Student + co-applicant PAN & Aadhaar", "Admission letter + fee structure", "Mark sheets", "Co-applicant income proof", "6 months bank statement"] },
  { keys: ["insurance", "bima", "policy"], name: "Insurance", page: "/insurance", about: "Health, life, motor aur loan protection insurance.", docs: ["PAN card", "Aadhaar card"] },
  { keys: ["personal", " pl ", "instant loan", "urgent"], name: "Personal Loan", page: "/personal-loan", about: "Shaadi, medical, travel ya kisi bhi zaroorat ke liye bina guarantee ka loan.", docs: SALARIED },
];

const has = (text: string, words: string[]) => words.some((w) => text.includes(w));

const findProduct = (text: string) => PRODUCTS.find((p) => has(text, p.keys));

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function parseAmount(text: string): number | null {
  let best: number | null = null;
  const re = /(\d[\d,]*(?:\.\d+)?)\s*(cr|crore|lakhs?|lacs?|l|k|thousand)?\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    let v = Number(m[1].replace(/,/g, ""));
    const u = (m[2] || "").toLowerCase();
    if (u === "cr" || u === "crore") v *= 1e7;
    else if (u === "l" || u.startsWith("la")) v *= 1e5;
    else if (u === "k" || u === "thousand") v *= 1e3;
    if (v >= 10000 && (best === null || v > best)) best = v;
  }
  return best;
}

function emiReply(text: string): Msg | null {
  const amount = parseAmount(text);
  if (!amount) return null;
  const rateM = text.match(/(\d+(?:\.\d+)?)\s*(%|percent)/);
  const tenM = text.match(/(\d+)\s*(years?|yrs?|saal|months?|mahine)\b/);
  const rate = rateM ? Number(rateM[1]) : 11;
  let months = 60;
  if (tenM) months = Math.max(1, tenM[2].startsWith("m") ? Number(tenM[1]) : Number(tenM[1]) * 12);
  const r = rate / 1200;
  const emi = r === 0 ? amount / months : (amount * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const assumed = [!rateM && "rate 11%", !tenM && "tenure 5 saal"].filter(Boolean).join(", ");
  return {
    role: "bot",
    text:
      `📊 EMI estimate${assumed ? ` (${assumed} maana)` : ""}\n` +
      `Loan: ${inr(amount)} · ${rate}% · ${months} months\n` +
      `EMI: ${inr(emi)} / month\nTotal interest: ${inr(emi * months - amount)}\n\n` +
      "Actual rate aapke profile aur bank pe depend karta hai.",
    links: [{ label: "Apni eligibility check karein", to: "/check-eligibility" }],
  };
}

function reply(raw: string): Msg {
  const text = ` ${raw.toLowerCase().trim()} `;
  const product = findProduct(text);

  if (has(text, [" hi ", " hii ", " hello ", " hey ", "namaste", " menu ", " start "])) {
    return { role: "bot", text: "Namaste! 🙏 Main aapki loan se judi madad kar sakta hoon. Kya chahiye?", chips: MAIN_CHIPS };
  }

  if (has(text, ["emi", "installment", "kist"])) {
    return (
      emiReply(text) ?? {
        role: "bot",
        text: "EMI nikalne ke liye amount, rate aur tenure likhiye.\nExample: EMI 10 lakh 10.5% 5 years",
        chips: ["EMI 5 lakh 11% 3 years", "EMI 25 lakh 8.5% 20 years"],
      }
    );
  }

  if (has(text, ["document", "docs", "kagaz", "papers", "checklist"])) {
    if (product) {
      return {
        role: "bot",
        text: `📄 ${product.name} ke documents:\n` + product.docs.map((d) => `• ${d}`).join("\n") + "\n\nBank 1–2 extra document maang sakta hai.",
        links: [{ label: `${product.name} details`, to: product.page }, { label: "Eligibility check", to: "/check-eligibility" }],
      };
    }
    return { role: "bot", text: "Kis loan ke documents chahiye?", chips: LOAN_CHIPS.map((c) => `${c} documents`) };
  }

  if (has(text, ["partner", "dsa", "earn", "kamai", "agent", "connector", "join"])) {
    return {
      role: "bot",
      text: "🤝 RupeeDial partner bankar loan cases refer karein aur har disbursal pe commission kamaayein. Free registration, training aur CRM milta hai.",
      links: [
        { label: "Partner registration", to: "/become-partner" },
        { label: "Learn & Earn", to: "/learn&earn" },
        { label: "Plans & pricing", to: "/pricing" },
      ],
    };
  }

  if (has(text, ["leadboard", "lead buy", "leads kharid", "buy lead"])) {
    return { role: "bot", text: "Partners LeadBoard pe verified loan leads dekh aur le sakte hain.", links: [{ label: "LeadBoard dekhein", to: "/leadboard" }, { label: "Pricing", to: "/pricing" }] };
  }

  if (has(text, ["cibil", "credit score", "score"])) {
    return {
      role: "bot",
      text:
        "Eligibility check ek enquiry hai. Lender decide karta hai ki uska credit check score ko affect karega ya nahi.\n\nScore ke liye aam baatein:\n• EMI / card bill time pe bharein\n• Card limit ka 30% se kam use karein\n• Ek saath bahut jagah loan apply na karein\n\nLender apni policy se score padhta hai.",
      links: [{ label: "Eligibility check (free)", to: "/check-eligibility" }],
    };
  }

  if (has(text, ["eligib", "milega", "kitna loan", "how much loan", "qualify"])) {
    return {
      role: "bot",
      text: "2 minute mein free eligibility check karein — documents ki zaroorat nahi, CIBIL pe asar nahi.",
      links: [{ label: "Eligibility check karein", to: "/check-eligibility" }],
    };
  }

  if (has(text, ["interest", "rate", "byaaj", "byaj", "roi"])) {
    return {
      role: "bot",
      text: "Interest rate aapke CIBIL, income, loan type aur bank pe depend karta hai. Eligibility check karke aapke profile ke hisaab se options dekhein, ya expert se baat karein.",
      links: [{ label: "Eligibility check", to: "/check-eligibility" }, wa(`Hi RupeeDial, mujhe ${product?.name ?? "loan"} ka interest rate jaanna hai`)],
    };
  }

  if (has(text, ["fee", "charge", "kharcha", "advance", "paisa lagega", "cost"])) {
    return {
      role: "bot",
      text: "RupeeDial koi advance fee nahi leta. Bank ki processing fee loan sanction ke time bank batata hai. Koi bhi aapse advance paise maange to humein turant batayein.",
      links: [wa("Hi RupeeDial, fees ke baare mein jaanna hai")],
    };
  }

  if (has(text, ["kitne din", "how long", "time lagega", "approval", "disburs", "kab tak"])) {
    return {
      role: "bot",
      text: "Documents complete hone par approval aam taur pe kuch working days mein ho jaata hai. Exact time bank aur loan type pe depend karta hai.",
      links: [{ label: "Apply / eligibility", to: "/check-eligibility" }],
    };
  }

  if (has(text, ["expert", "call", "baat", "talk", "contact", "number", "phone", "help", "madad"])) {
    return {
      role: "bot",
      text: `📞 Hamare loan expert se baat karein: ${PHONE}\nYa callback request karein — expert khud call karega.`,
      links: [{ label: "Callback request", to: "/expert" }, wa("Hi RupeeDial, mujhe loan ke liye expert se baat karni hai"), { label: "Contact page", to: "/contact" }],
    };
  }

  if (product) {
    return {
      role: "bot",
      text: `✅ ${product.name}\n${product.about}`,
      links: [
        { label: "Details dekhein", to: product.page },
        { label: "Eligibility check", to: "/check-eligibility" },
        wa(`Hi RupeeDial, mujhe ${product.name} chahiye`),
      ],
      chips: [`${product.name} documents`, "EMI calculate karo"],
    };
  }

  if (has(text, ["loan", "finance", "paisa", "money", "chahiye"])) {
    return { role: "bot", text: "Kaunsa loan chahiye?", chips: LOAN_CHIPS };
  }

  return {
    role: "bot",
    text: "Samajh nahi aaya 🙂 Neeche se chuniye ya apna sawaal expert se WhatsApp pe poochhiye.",
    chips: MAIN_CHIPS,
    links: [wa(`Hi RupeeDial, ${raw.trim()}`)],
  };
}

const CHIP_ALIASES: Record<string, string> = {
  "EMI calculate karo": "emi",
  "Eligibility check": "eligibility",
  "Documents list": "documents",
  "Partner banna hai": "partner",
  "Expert se baat": "expert",
  "Loan chahiye": "loan chahiye",
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: "👋 Welcome to RupeeDial! Loan, EMI, documents ya partner — kuch bhi poochhiye.", chips: MAIN_CHIPS },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, isOpen]);

  const send = (value: string) => {
    const text = value.trim();
    if (!text || typing) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, reply(CHIP_ALIASES[text] ?? text)]);
      setTyping(false);
    }, 450);
  };

  const last = messages.length - 1;

  return (
    <>
      <a
        href={`https://wa.me/${WHATSAPP}?text=Hi%20RupeeDial%20Team`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 left-5 bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-2xl z-50 hover:scale-105 transition-all duration-300"
      >
        <FaWhatsapp size={26} />
      </a>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 bg-green-600 text-white px-5 py-3 rounded-full shadow-2xl z-50 hover:scale-105 transition-all duration-300 font-medium"
      >
        💬 Ask RupeeDial
      </button>

      {isOpen && (
        <div className="fixed bottom-20 right-5 w-[min(370px,calc(100vw-2.5rem))] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden border">
          <div className="bg-green-600 text-white p-4 font-semibold flex justify-between items-center">
            <span>Ask RupeeDial</span>
            <button onClick={() => setIsOpen(false)} aria-label="Close">
              ✖
            </button>
          </div>

          <div className="h-[min(420px,60vh)] overflow-y-auto p-3 bg-gray-50">
            {messages.map((msg, index) => (
              <div key={index} className={`mb-3 flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`px-4 py-2 rounded-2xl max-w-[85%] text-sm whitespace-pre-line ${
                    msg.role === "user" ? "bg-green-600 text-white" : "bg-white border text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.links && msg.links.length > 0 && (
                  <div className="mt-2 flex max-w-[85%] flex-col gap-1.5">
                    {msg.links.map((l) =>
                      l.external ? (
                        <a key={l.label} href={l.to} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-green-600 bg-white px-3 py-1.5 text-xs font-semibold text-green-700 hover:bg-green-50">
                          {l.label} ↗
                        </a>
                      ) : (
                        <Link key={l.label} to={l.to} onClick={() => setIsOpen(false)} className="rounded-xl border border-green-600 bg-white px-3 py-1.5 text-xs font-semibold text-green-700 hover:bg-green-50">
                          {l.label} →
                        </Link>
                      ),
                    )}
                  </div>
                )}
                {index === last && msg.chips && msg.chips.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.chips.map((c) => (
                      <button key={c} type="button" onClick={() => send(c)} className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 hover:border-green-600 hover:text-green-700">
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && <div className="mb-3 inline-block rounded-2xl border bg-white px-4 py-2 text-sm text-gray-400">typing…</div>}
            <div ref={endRef} />
          </div>

          <form
            className="p-3 border-t flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border rounded-full px-4 py-2 outline-none text-sm"
            />
            <button type="submit" className="bg-green-600 text-white px-4 rounded-full" aria-label="Send">
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBot;
