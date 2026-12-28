"use client";

import { usePreferences } from "@/context/PreferencesContext";
import { pickText, siteConfig } from "@/data/site";

export function Footer() {
  const { lang } = usePreferences();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--ink)]">
            <span
              className="w-2 h-2 bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span>{pickText(siteConfig.identity.name, lang)}</span>
            <span aria-hidden="true" className="text-[var(--border)]">
              ·
            </span>
            <span className="text-[var(--muted)]">
              {pickText(siteConfig.identity.location, lang)}
            </span>
          </div>
          <p className="text-xs text-[var(--muted)]">
            {pickText(siteConfig.identity.academicMajor, lang)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <a
            href={siteConfig.links.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            {siteConfig.links.instagram.handle}
          </a>
          <span aria-hidden="true" className="text-[var(--border)]">
            /
          </span>
          <a
            href={siteConfig.links.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            {siteConfig.links.telegram.handle}
          </a>
          <span aria-hidden="true" className="text-[var(--border)]">
            /
          </span>
          <span className="text-[var(--ink)] font-medium">
            {siteConfig.footerSignature}
          </span>
        </div>
      </div>
    </footer>
  );
}
