import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { LevelSelector } from "@/components/sections/LevelSelector";
import { LevelDetail } from "@/components/sections/LevelDetail";
import { ProgressSection } from "@/components/sections/ProgressSection";

import { getLevels, TRANSLATIONS } from "@/data/wida-content";
import { StartHereAccordion } from "@/components/sections/StartHereAccordion";

export default function Home() {
  const [lang, setLang] = useState("en");
  const [selectedLevelId, setSelectedLevelId] = useState<1|2|3|4|5|6|null>(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const levels = getLevels(lang);
  const selectedLevel = selectedLevelId
    ? levels.find((level) => level.id === selectedLevelId)
    : undefined;

  useEffect(() => {
    const documentLanguages: Record<string, string> = {
      en: "en",
      es: "es",
      fr: "fr",
      zh: "zh-Hans",
      ja: "ja",
      ko: "ko",
      de: "de",
    };

    document.documentElement.lang = documentLanguages[lang] ?? "en";
    document.title = `My Multilingual Family · ${t.appTitle}`;
  }, [lang, t.appTitle]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="family-guide-shell min-h-screen flex flex-col text-foreground">
      <a href="#main-content" className="skip-link no-print">
        {t.skipToMain}
      </a>
      <Navbar lang={lang} setLang={setLang} onPrint={handlePrint} showPrint={selectedLevel !== undefined} t={t} />
      
      <main id="main-content" tabIndex={-1} className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 flex flex-col gap-10 md:gap-14">
        {/* Hero Section */}
        <HeroSection lang={lang} setLang={setLang} t={t} />

        {/* Level Selector */}
        <section className="no-print w-full max-w-7xl mx-auto">
          <div className="text-left mb-5 sm:mb-6">
            <h2 id="level-selector-label" className="text-xl sm:text-2xl">{t.selectLevel}</h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground text-balance">{t.selectLevelHelp}</p>
          </div>
          <LevelSelector 
            levels={levels} 
            selectedId={selectedLevelId} 
            onSelect={setSelectedLevelId} 
            labelId="level-selector-label"
          />
        </section>

        {selectedLevel ? (
          <>
            <p className="sr-only" aria-live="polite">
              {t.levelLabel} {selectedLevel.id}: {selectedLevel.name}
            </p>
            <section className="w-full">
              <LevelDetail
                level={selectedLevel}
                t={t}
                lang={lang}
              />
            </section>

            <div className="w-full">
              <ProgressSection t={t} />
            </div>
          </>
        ) : (
          <div className="family-empty-state no-print max-w-7xl w-full mx-auto rounded-[var(--radius-card)] border border-dashed border-border px-5 py-6 text-center">
            <p className="text-sm sm:text-base text-muted-foreground">{t.selectLevelEmpty}</p>
          </div>
        )}

        {/* Secondary help */}
        <section className="no-print w-full max-w-2xl mx-auto">
          <StartHereAccordion t={t} />
        </section>
      </main>

      <Footer t={t} />
    </div>
  );
}
