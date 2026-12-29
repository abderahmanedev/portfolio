"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText, siteConfig } from "@/data/site";

export function StackMatrix() {
  const { lang } = usePreferences();
  const { index, label, title, columns } = siteConfig.stackSection;

  return (
    <section
      id="stack"
      className="py-16 sm:py-20 border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={index}
          label={pickText(label, lang)}
          title={pickText(title, lang)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-s border-[var(--border)]">
          {columns.map((column, idx) => (
            <Reveal
              key={column.code}
              delay={idx * 0.05}
              className="border-e border-b border-[var(--border)] bg-[var(--surface)] flex flex-col"
            >
              <div className="p-5 border-b border-[var(--border)] bg-[var(--surface-recess)]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs text-[var(--accent)] font-medium tabular-nums">
                    {column.code}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                    {String(column.items.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-[var(--ink)]">
                  {pickText(column.title, lang)}
                </h3>
                <p className="text-xs text-[var(--muted)] mt-1">
                  {pickText(column.subtitle, lang)}
                </p>
              </div>

              <ul className="divide-y divide-[var(--border)] flex-1">
                {column.items.map((item) => {
                  const text = pickText(item.label, lang);
                  return (
                    <li
                      key={item.label.en}
                      className="px-5 py-3.5 flex items-center gap-2.5"
                    >
                      <span
                        className="w-1.5 h-1.5 bg-[var(--accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span
                        dir={item.isMono && lang === "ar" ? "ltr" : undefined}
                        className={`text-[13px] leading-snug text-[var(--ink)] ${
                          item.isMono ? "font-mono" : "font-medium"
                        }`}
                      >
                        {text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
