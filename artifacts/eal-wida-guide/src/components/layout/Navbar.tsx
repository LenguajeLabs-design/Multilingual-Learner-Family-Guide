import { Printer } from "lucide-react";
import { TRANSLATIONS } from "@/data/wida-content";

type NavbarProps = {
  lang?: string;
  setLang?: (l: string) => void;
  onPrint?: () => void;
  showPrint?: boolean;
  t?: typeof TRANSLATIONS.en;
};

export function Navbar({
  lang = "en",
  setLang = () => {},
  onPrint = () => {},
  showPrint = false,
  t = TRANSLATIONS.en,
}: NavbarProps) {
  return (
    <header className="w-full bg-card/90 backdrop-blur-xl border-b border-border/80 px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between no-print sticky top-0 z-50 transition-colors">
      <div className="flex items-center gap-3 min-w-0">
        <img
          src={`${import.meta.env.BASE_URL}family-guide-logo.png`}
          alt="Multilingual Learner Family Guide"
          className="family-guide-logo-mark"
        />
        <p className="family-guide-wordmark">
          {t.appTitle}
        </p>
      </div>
      
      <div className="flex items-center gap-3 sm:gap-4">
        <label htmlFor="language-selector" className="sr-only">
          {t.chooseLanguage}
        </label>
        <select 
          id="language-selector"
          aria-label={t.chooseLanguage}
          value={lang} 
          onChange={(e) => setLang(e.target.value)}
          className="min-h-11 text-sm border border-border rounded-[var(--radius-control)] bg-surface-muted py-2 px-3 text-foreground transition-colors font-semibold hover:bg-secondary"
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
          <option value="zh">中文</option>
          <option value="ja">日本語</option>
          <option value="ko">한국어</option>
          <option value="de">Deutsch</option>
        </select>

        {showPrint && (
          <button
            type="button"
            onClick={onPrint}
            aria-label={t.printButton}
            className="min-h-11 min-w-11 flex items-center justify-center gap-2 rounded-[var(--radius-control)] border border-border bg-card px-3 sm:px-4 py-2 text-sm font-semibold text-foreground [box-shadow:var(--shadow-control)] transition-colors hover:bg-secondary"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span className="hidden md:inline">{t.printButton}</span>
          </button>
        )}
      </div>
    </header>
  );
}
