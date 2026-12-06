"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function PoliticaPrivacidad() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen px-6 md:px-16 pt-32 pb-20 bg-bg">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-text tracking-tight mb-2">{t.privacyPage.title}</h1>
        <p className="text-xs text-muted mb-10">{t.privacyPage.updated}</p>

        <div className="flex flex-col gap-8">
          {t.privacyPage.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-sm font-semibold text-text mb-2">{section.heading}</h2>
              <p className="text-sm text-muted leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
