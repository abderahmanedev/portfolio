"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText, siteConfig } from "@/data/site";

export function JourneyTimeline() {
  const { lang } = usePreferences();
  const { index, label, title, milestones } = siteConfig.journeySection;

  return (
    <section
      id="journey"
      className="py-16 sm:py-20 border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={index}
          label={pickText(label, lang)}
          title={pickText(title, lang)}
        />

        <div className="relative ms-2 sm:ms-4 border-s border-[var(--border)] space-y-6">
          {milestones.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 0.05}
              className="relative ps-6 sm:ps-8"
            >
              {/* Signal Red Square Marker */}
              <span
                aria-hidden="true"
                className="absolute -start-[5.5px] top-6 w-2.5 h-2.5 bg-[var(--accent)] border border-[var(--surface)]"
              />

              <div className="bg-[var(--surface)] border border-[var(--border)] rounded-sm p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border)]">
                  <div className="flex items-center gap-2.5 font-mono text-xs">
                    <span className="text-[var(--accent)] font-medium tabular-nums">
                      {item.index}
                    </span>
                    <span aria-hidden="true" className="text-[var(--border)]">
                      /
                    </span>
                    <span className="text-[var(--ink)] font-medium">
                      {pickText(item.period, lang)}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] rounded-[2px]">
                    {pickText(item.tag, lang)}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-semibold text-[var(--ink)] mb-2">
                  {pickText(item.title, lang)}
                </h3>

                <p className="text-sm text-[var(--muted)] leading-relaxed max-w-3xl">
                  {pickText(item.description, lang)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
