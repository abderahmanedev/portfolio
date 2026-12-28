"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpLeft, ArrowUpRight, FileText } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText, siteConfig } from "@/data/site";

export function HeroSection() {
  const { lang } = usePreferences();
  const DirectionalArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
  const hasCv = Boolean(siteConfig.optional.cvPath.trim());

  return (
    <section
      id="top"
      className="border-b border-[var(--border)] swiss-grid-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Top Availability Status Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 px-3 py-1.5 mb-8 border border-[var(--border)] bg-[var(--surface)] rounded-sm"
        >
          <span
            className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[var(--ink)]">
            {pickText(siteConfig.hero.status, lang)}
          </span>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Primary Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <p className="font-mono text-xs tracking-wider uppercase text-[var(--muted)] mb-4">
              {pickText(siteConfig.hero.kicker, lang)}
            </p>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[3.15rem] font-bold text-[var(--ink)] leading-[1.16] mb-6">
              {pickText(siteConfig.hero.headline, lang)}
            </h1>

            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl mb-8">
              {pickText(siteConfig.hero.valueProposition, lang)}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold rounded-sm transition-colors"
              >
                <span>{pickText(siteConfig.hero.primaryCta, lang)}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--ink)] text-[var(--ink)] text-sm font-semibold rounded-sm transition-colors"
              >
                <span>{pickText(siteConfig.hero.secondaryCta, lang)}</span>
                <DirectionalArrow className="w-4 h-4" aria-hidden="true" />
              </a>

              {hasCv ? (
                <a
                  href={siteConfig.optional.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] text-[var(--ink)] text-sm font-medium rounded-sm transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>{pickText(siteConfig.hero.cvCta, lang)}</span>
                </a>
              ) : null}
            </div>
          </motion.div>

          {/* Monospace Technical Spec Sheet Panel */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label={pickText(siteConfig.hero.specSheetHeader, lang)}
            className="lg:col-span-5 bg-[var(--surface)] border border-[var(--border)] rounded-sm"
          >
            <div className="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between gap-2 bg-[var(--surface-recess)]">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 bg-[var(--accent)] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-medium tracking-wider uppercase text-[var(--ink)]">
                  {pickText(siteConfig.hero.specSheetHeader, lang)}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)] uppercase">
                {pickText(siteConfig.hero.specSheetBadge, lang)}
              </span>
            </div>

            <dl className="divide-y divide-[var(--border)]">
              {siteConfig.hero.specRows.map((row) => (
                <div
                  key={row.key.en}
                  className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 items-baseline"
                >
                  <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-wide text-[var(--muted)]">
                    {pickText(row.key, lang)}
                  </dt>
                  <dd
                    className={`sm:col-span-8 text-sm text-[var(--ink)] leading-snug ${
                      row.monoValue ? "font-mono text-[13px] tabular-nums" : ""
                    }`}
                  >
                    {pickText(row.value, lang)}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
