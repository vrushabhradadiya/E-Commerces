
import { useSelector } from "react-redux";

const icon = "h-10 w-10 shrink-0 text-[#0a6cff]";
const svg = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: icon,
  "aria-hidden": true,
};

const FEATURES = [
  {
    title: "Free Shipping",
    text: "Above ₹999",
    icon: (
      <svg {...svg}>
        <path d="M4 12h24v20H4zM28 18h8l8 8v6H28z" />
        <circle cx="13" cy="35" r="3.5" fill="white" />
        <circle cx="35" cy="35" r="3.5" fill="white" />
        <path d="M9 18h10M9 24h7" />
      </svg>
    ),
  },
  {
    title: "Secure Payments",
    text: "100% Secure",
    icon: (
      <svg {...svg}>
        <path d="M24 5 8 11v11c0 10 7 17 16 21 9-4 16-11 16-21V11z" />
        <path d="m16 24 6 6 11-12" />
      </svg>
    ),
  },
  {
    title: "Easy Returns",
    text: "Within 7 Days",
    icon: (
      <svg {...svg}>
        <path d="M40 24a16 16 0 0 1-28 10.500M8 24A16 16 0 0 1 36 13.500" />
        <path d="M36 6v8h-8M12 42v-8h8" />
        <path d="M24 16v9l5 3" />
      </svg>
    ),
  },
  {
    title: "24/7 Support",
    text: "We're here to help",
    icon: (
      <svg {...svg}>
        <path d="M8 28v-4a16 16 0 0 1 32 0v4" />
        <rect x="6" y="25" width="7" height="12" rx="3" />
        <rect x="35" y="25" width="7" height="12" rx="3" />
        <path d="M38 37c0 4-4 6-10 6" />
        <circle cx="26" cy="43" r="1.500" fill="currentColor" />
      </svg>
    ),
  },
];

export default function FeaturesBar() {
  const Mode = useSelector((state) => state.theme.Mode);

  return (
    <section className="w-full mt-4 font-sans">
      <div className="mx-auto max-w-7xl">
        <div className={`grid grid-cols-1 gap-5 rounded-xl border p-5 shadow-sm transition-colors duration-300 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:p-0 ${
          Mode === "dark"
            ? "border-slate-700 bg-slate-900 lg:divide-slate-700"
            : "border-slate-200 bg-white lg:divide-slate-200"
        }`}>
          {FEATURES.map((f) => (
            <div key={f.title} className="flex items-center gap-4 lg:justify-center lg:px-6 lg:py-4">
              {f.icon}
              <div>
                <p className={`text-sm font-semibold ${
                  Mode === "dark" ? "text-white" : "text-slate-900"
                }`}>
                  {f.title}
                </p>
                <p className={`text-sm ${
                  Mode === "dark" ? "text-slate-400" : "text-slate-500"
                }`}>
                  {f.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
