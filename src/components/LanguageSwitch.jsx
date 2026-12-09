import { useLanguage } from "./LanguageProvider";

const ThaiFlag = () => (
  <svg
    viewBox="0 0 30 20"
    className="h-4 w-6 shrink-0 rounded-[2px]"
    aria-hidden="true"
  >
    <rect width="30" height="20" fill="#A51931" />
    <rect y="3.33" width="30" height="13.34" fill="#F4F5F8" />
    <rect y="6.67" width="30" height="6.66" fill="#2D2A4A" />
  </svg>
);

const USFlag = () => (
  <svg
    viewBox="0 0 19 10"
    className="h-4 w-6 shrink-0 rounded-[2px]"
    aria-hidden="true"
  >
    <rect width="19" height="10" fill="#fff" />
    {[0, 2, 4, 6, 8, 10, 12].map((i) => (
      <rect
        key={i}
        y={(i * 10) / 13}
        width="19"
        height={10 / 13}
        fill="#B22234"
      />
    ))}
    <rect width="7.6" height={(7 * 10) / 13} fill="#3C3B6E" />
    {Array.from({ length: 9 }).flatMap((_, r) =>
      Array.from({ length: r % 2 === 0 ? 6 : 5 }).map((__, c) => (
        <circle
          key={`${r}-${c}`}
          cx={r % 2 === 0 ? 0.6 + c * 1.2 : 1.2 + c * 1.2}
          cy={0.55 + r * 0.55}
          r="0.2"
          fill="#fff"
        />
      ))
    )}
  </svg>
);

const LANGS = {
  th: { label: "ไทย", Flag: ThaiFlag },
  en: { label: "English", Flag: USFlag },
};

export default function LanguageSwitch() {
  const { lang, toggleLang } = useLanguage();
  const currentCode = lang === "en" ? "en" : "th";
  const nextCode = currentCode === "th" ? "en" : "th";
  const { label, Flag } = LANGS[currentCode];

  return (
    <button
      type="button"
      data-no-translate="true"
      onClick={toggleLang}
      aria-label={`Switch language to ${LANGS[nextCode].label}`}
      className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white hover:bg-neutral-800 cursor-pointer whitespace-nowrap"
    >
      <Flag />
      <span>{label}</span>
    </button>
  );
}
