"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText, siteConfig } from "@/data/site";

export function HighlightsGrid() {
  const { lang } = usePreferences();
  const { index, label, title, bioLabel, bio, items } =
    siteConfig.highlightsSection;

  return (
    <section
      id="about"
      className="py-16 sm:py-20 border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={index}
          label={pickText(label, lang)}
          title={pickText(title, lang)}
        />

        {/* Grounded About Bio Panel */}
        <Reveal className="mb-6 bg-[var(--surface)] border border-[var(--border)] rounded-sm p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-3">
            <span className="w-2 h-2 bg-[var(--accent)] shrink-0" aria-hidden="true" />
            <span>{pickText(bioLabel, lang)}</span>
          </div>
          <p className="text-base sm:text-lg text-[var(--ink)] leading-[1.85] max-w-4xl">
            {pickText(bio, lang)}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-s border-[var(--border)]">
          {items.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 0.05}
              className="border-e border-b border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[var(--border)]">
                  <span className="font-mono text-lg font-medium text-[var(--accent)] tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-mono text-[11px] tracking-wider uppercase text-[var(--muted)]">
                    {item.code}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-semibold text-[var(--ink)] mb-2.5">
                  {pickText(item.title, lang)}
                </h3>

                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {pickText(item.description, lang)}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border)]">
                <span className="font-mono text-xs text-[var(--ink)]">
                  {pickText(item.meta, lang)}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
