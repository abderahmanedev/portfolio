"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText, siteConfig } from "@/data/site";

export function Header() {
  const { lang, theme, toggleLang, toggleTheme } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/#about", tag: "#about", label: pickText(siteConfig.nav.about, lang) },
    {
      href: "/#projects",
      tag: "#projects",
      label: pickText(siteConfig.nav.projects, lang),
    },
    { href: "/#stack", tag: "#stack", label: pickText(siteConfig.nav.stack, lang) },
    {
      href: "/#journey",
      tag: "#journey",
      label: pickText(siteConfig.nav.journey, lang),
    },
    {
      href: "/#contact",
      tag: "#contact",
      label: pickText(siteConfig.nav.contact, lang),
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/#top"
          className="inline-flex items-center gap-2 sm:gap-2.5 text-[var(--ink)] hover:opacity-85 transition-opacity min-w-0"
        >
          <span
            className="w-2.5 h-2.5 bg-[var(--accent)] rounded-[1px] shrink-0"
            aria-hidden="true"
          />
          <span className="text-[13px] sm:text-sm font-semibold text-[var(--ink)] truncate">
            {pickText(siteConfig.brandMark, lang)}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors relative py-1 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[var(--accent)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-center"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={pickText(siteConfig.nav.langSwitchLabel, lang)}
            className="h-9 px-3 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] rounded-sm text-xs font-medium inline-flex items-center gap-1.5 text-[var(--ink)] transition-colors cursor-pointer"
          >
            <span
              className={
                lang === "en"
                  ? "text-[var(--accent)] font-medium"
                  : "text-[var(--muted)]"
              }
            >
              EN
            </span>
            <span aria-hidden="true" className="text-[var(--border)]">
              /
            </span>
            <span
              className={
                lang === "ar"
                  ? "text-[var(--accent)] font-semibold"
                  : "text-[var(--muted)]"
              }
            >
              عربي
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? pickText(siteConfig.nav.themeToLight, lang)
                : pickText(siteConfig.nav.themeToDark, lang)
            }
            className="w-9 h-9 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] rounded-sm inline-flex items-center justify-center text-[var(--ink)] transition-colors cursor-pointer"
          >
            <Moon className="w-4 h-4 theme-icon-light" aria-hidden="true" />
            <Sun className="w-4 h-4 theme-icon-dark" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={pickText(siteConfig.nav.menuLabel, lang)}
            className="md:hidden w-9 h-9 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] rounded-sm inline-flex items-center justify-center text-[var(--ink)] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[var(--border)] bg-[var(--surface)]"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col divide-y divide-[var(--border)]">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-xs font-medium text-[var(--muted)]">
                  {item.tag}
                </span>
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
