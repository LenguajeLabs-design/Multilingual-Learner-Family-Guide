import { useState, type CSSProperties } from "react";
import { TRANSLATIONS } from "@/data/wida-content";
import "./hero-section.css";

/** Each family is greeted in its own language. `letters` drift from the house when it is chosen. */
const GREETINGS = [
  { lang: "en", tag: "en", hello: "Hello", name: "English", letters: ["a", "B", "c", "d", "E", "f", "g"] },
  { lang: "es", tag: "es", hello: "Hola", name: "Español", letters: ["ñ", "á", "¿", "é", "¡", "ó", "ll"] },
  { lang: "fr", tag: "fr", hello: "Bonjour", name: "Français", letters: ["ç", "é", "œ", "à", "ê", "ù", "ï"] },
  { lang: "zh", tag: "zh-Hans", hello: "你好", name: "中文", letters: ["家", "爱", "书", "学", "话", "友", "字"] },
  { lang: "ja", tag: "ja", hello: "こんにちは", name: "日本語", letters: ["あ", "本", "い", "家", "う", "え", "お"] },
  { lang: "ko", tag: "ko", hello: "안녕하세요", name: "한국어", letters: ["가", "나", "책", "다", "집", "라", "말"] },
  { lang: "de", tag: "de", hello: "Hallo", name: "Deutsch", letters: ["ß", "ä", "ö", "ü", "Ä", "Ö", "Ü"] },
];
const ALL_LANGUAGES = GREETINGS.map(({ letters }) => letters[0]);

/** Sideways drift (px), start delay (s) and level color for each letter. */
const FLIGHT = [
  [-70, 0, 1], [46, 0.35, 4], [-22, 0.75, 3], [84, 1.1, 5], [-104, 1.45, 6], [16, 1.8, 2], [62, 2.1, 1],
];

/**
 * The published HTML starts these entrances before the app mounts over it.
 * Carrying the time already spent across stops them from playing twice.
 */
function elapsedSincePaint(): string {
  if (typeof window === "undefined") return "0ms";
  const [paint] = performance.getEntriesByType("paint");
  return paint ? `${Math.round(performance.now() - paint.startTime)}ms` : "0ms";
}

type HeroSectionProps = {
  lang: string;
  setLang: (lang: string) => void;
  t: typeof TRANSLATIONS.en;
};

export function HeroSection({ lang, setLang, t }: HeroSectionProps) {
  const [elapsed] = useState(elapsedSincePaint);
  const [initialLang] = useState(lang);
  const [changed, setChanged] = useState(false);
  if (!changed && lang !== initialLang) setChanged(true);

  const letters = changed
    ? (GREETINGS.find((greeting) => greeting.lang === lang)?.letters ?? ALL_LANGUAGES)
    : ALL_LANGUAGES;

  return (
    <section
      className="family-guide-hero no-print"
      style={{ "--page-elapsed": changed ? "0ms" : elapsed } as CSSProperties}
    >
      <div key={lang} className="text-center space-y-5">
        <h1 className="hero-settle family-guide-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-balance max-w-3xl mx-auto">
          {t.appTitle}
        </h1>
        <p
          className="hero-settle family-guide-subtitle text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-balance"
          style={{ "--wait": "0.12s" } as CSSProperties}
        >
          {t.appSubtitle}
        </p>
      </div>

      <div className="welcome">
        <div className="welcome__greetings" role="group" aria-label={t.chooseLanguage}>
          {GREETINGS.map(({ lang: code, tag, hello, name }, i) => (
            <button
              key={code}
              type="button"
              lang={tag}
              aria-label={`${hello}, ${name}`}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
              style={{ "--i": i } as CSSProperties}
            >
              {hello}
            </button>
          ))}
        </div>

        <div className="welcome__scene" aria-hidden="true">
          <svg className="hill hill--back" viewBox="0 0 1200 150" preserveAspectRatio="none">
            <path d="M0 92C150 30 300 24 470 66S800 118 960 58s190-34 240-22v114H0Z" />
          </svg>
          <svg className="hill hill--middle" viewBox="0 0 1200 150" preserveAspectRatio="none">
            <path d="M0 112C190 128 340 66 600 62s420 66 600 34v54H0Z" />
          </svg>

          <div key={changed ? lang : "all"} className="welcome__letters">
            {letters.map((letter, i) => (
              <span
                key={i}
                style={{
                  "--drift": `${FLIGHT[i][0]}px`,
                  "--wait": `${(changed ? 0 : 1.1) + FLIGHT[i][1]}s`,
                  "--ink": `var(--level-${FLIGHT[i][2]})`,
                } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </div>

          {/* The house and open book from the logo. */}
          <svg className="welcome__house" viewBox="0 0 132 88">
            <path className="house" d="M62 28V12h-9v7L39 6 2 38h9v44h56V38h9Z" />
            <path className="door" d="M29 82V58a10 10 0 0 1 20 0v24Z" />
            <path className="cover" d="M64 40v44q18-5 32 2 14-7 32-2V40Z" />
            <path className="page page--left" d="M69 34q15-2 26 7v40q-12-8-26-5Z" />
            <path className="page page--right" d="M123 34q-15-2-26 7v40q12-8 26-5Z" />
          </svg>

          <svg className="hill hill--front" viewBox="0 0 1200 150" preserveAspectRatio="none">
            <path d="M0 124c220-34 420-14 610-2s420-34 590-10v38H0Z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
