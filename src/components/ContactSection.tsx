"use client";

import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { usePreferences } from "@/context/PreferencesContext";
import { formatGithubHandle, pickText, siteConfig } from "@/data/site";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GitHubGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ContactSection() {
  const { lang } = usePreferences();
  const {
    index,
    label,
    title,
    subtitle,
    verifiedTitle,
    openChannel,
    emailLabel,
    githubLabel,
    githubSummary,
    briefBuilder,
  } = siteConfig.contactSection;

  const [selectedTypeId, setSelectedTypeId] = useState<string>(
    briefBuilder.types[0].id
  );
  const [senderName, setSenderName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const DirectionalArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  const optionalEmail = siteConfig.optional.email.trim();
  const optionalGithub = siteConfig.optional.githubUrl.trim();
  const githubDisplayHandle = formatGithubHandle(optionalGithub);
  const cleanEmail = optionalEmail.replace(/^mailto:/, "");

  const activeType = useMemo(() => {
    return (
      briefBuilder.types.find((t) => t.id === selectedTypeId) ??
      briefBuilder.types[0]
    );
  }, [briefBuilder.types, selectedTypeId]);

  const generatedBrief = useMemo(() => {
    const typeLabel = pickText(activeType.label, lang);
    const cleanName = senderName.trim();
    const cleanNote = note.trim();

    if (lang === "ar") {
      const greeting = cleanName
        ? `السلام عليكم المهندس عبد الرحمان، معك ${cleanName}.`
        : "السلام عليكم المهندس عبد الرحمان،";
      const topic = `نوع الطلب: ${typeLabel}`;
      const details = cleanNote
        ? `التفاصيل: ${cleanNote}`
        : "التفاصيل: أود مناقشة فكرة مشروع وإمكانية التعاون.";
      return `${greeting}\n${topic}\n${details}`;
    }

    const greeting = cleanName
      ? `Hello Eng Abderrahmane, this is ${cleanName}.`
      : "Hello Eng Abderrahmane,";
    const topic = `Project Type: ${typeLabel}`;
    const details = cleanNote
      ? `Details: ${cleanNote}`
      : "Details: I would like to discuss a project or collaboration scope.";
    return `${greeting}\n${topic}\n${details}`;
  }, [activeType, lang, senderName, note]);

  const mailtoHref = useMemo(() => {
    if (!cleanEmail) return "";
    const subject = encodeURIComponent(
      `${pickText(activeType.label, lang)} — ${pickText(siteConfig.identity.name, lang)}`
    );
    const body = encodeURIComponent(generatedBrief);
    return `mailto:${cleanEmail}?subject=${subject}&body=${body}`;
  }, [cleanEmail, activeType, lang, generatedBrief]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = generatedBrief;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={index}
          label={pickText(label, lang)}
          title={pickText(title, lang)}
          subtitle={pickText(subtitle, lang)}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Verified Direct Contact Cards */}
          <Reveal className="lg:col-span-6 space-y-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              {pickText(verifiedTitle, lang)}
            </div>

            <div
              className={`grid gap-4 ${
                optionalGithub ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
              }`}
            >
              <a
                href={siteConfig.links.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] rounded-sm p-5 transition-colors h-full"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 border border-[var(--border)] bg-[var(--bg)] rounded-sm flex items-center justify-center text-[var(--ink)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors shrink-0">
                        <InstagramGlyph className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[var(--ink)]">
                          {pickText(siteConfig.links.instagram.label, lang)}
                        </div>
                        <div className="font-mono text-xs text-[var(--accent)] truncate">
                          {siteConfig.links.instagram.handle}
                        </div>
                      </div>
                    </div>
                    <DirectionalArrow
                      className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed mb-4">
                    {pickText(siteConfig.links.instagram.summary, lang)}
                  </p>
                </div>

                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink)]">
                  {pickText(openChannel, lang)}
                </span>
              </a>

              {optionalGithub ? (
                <a
                  href={optionalGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] rounded-sm p-5 transition-colors h-full"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 border border-[var(--border)] bg-[var(--bg)] rounded-sm flex items-center justify-center text-[var(--ink)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors shrink-0">
                          <GitHubGlyph className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[var(--ink)]">
                            {pickText(githubLabel, lang)}
                          </div>
                          <div className="font-mono text-xs text-[var(--accent)] truncate">
                            {githubDisplayHandle}
                          </div>
                        </div>
                      </div>
                      <DirectionalArrow
                        className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed mb-4">
                      {pickText(githubSummary, lang)}
                    </p>
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink)]">
                    {pickText(openChannel, lang)}
                  </span>
                </a>
              ) : null}
            </div>

            {cleanEmail ? (
              <a
                href={`mailto:${cleanEmail}`}
                className="group flex items-center justify-between gap-3 bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] rounded-sm p-4 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 border border-[var(--border)] bg-[var(--bg)] rounded-sm flex items-center justify-center text-[var(--ink)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-colors shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-[var(--muted)]">
                      {pickText(emailLabel, lang)}
                    </div>
                    <div className="font-mono text-xs sm:text-sm text-[var(--ink)] truncate">
                      {cleanEmail}
                    </div>
                  </div>
                </div>
                <DirectionalArrow
                  className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>
            ) : null}
          </Reveal>

          {/* Quick Project Brief Helper */}
          <Reveal
            delay={0.08}
            className="lg:col-span-6 bg-[var(--surface)] border border-[var(--border)] rounded-sm"
          >
            <div className="px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface-recess)] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink)]">
                  {pickText(briefBuilder.header, lang)}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                DM READY
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {pickText(briefBuilder.helperText, lang)}
              </p>

              {/* Project Type Selector */}
              <div>
                <div className="font-mono text-xs uppercase text-[var(--muted)] mb-2.5">
                  {pickText(briefBuilder.typeLabel, lang)}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {briefBuilder.types.map((opt) => {
                    const active = selectedTypeId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedTypeId(opt.id)}
                        className={`px-3.5 py-2.5 border rounded-sm text-start text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                            : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--ink)]"
                        }`}
                      >
                        {pickText(opt.label, lang)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Name + Note Inputs */}
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label
                    htmlFor="brief-sender-name"
                    className="block font-mono text-xs uppercase text-[var(--muted)] mb-1.5"
                  >
                    {pickText(briefBuilder.nameLabel, lang)}
                  </label>
                  <input
                    id="brief-sender-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={pickText(briefBuilder.namePlaceholder, lang)}
                    className="w-full px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--muted)] rounded-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-note"
                    className="block font-mono text-xs uppercase text-[var(--muted)] mb-1.5"
                  >
                    {pickText(briefBuilder.noteLabel, lang)}
                  </label>
                  <textarea
                    id="brief-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={pickText(briefBuilder.notePlaceholder, lang)}
                    className="w-full px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--muted)] rounded-sm focus:outline-none focus:border-[var(--accent)] transition-colors resize-y"
                  />
                </div>
              </div>

              {/* Live Formatted Message Preview */}
              <div className="border border-[var(--border)] bg-[var(--bg)] rounded-sm p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] mb-2">
                  {pickText(briefBuilder.previewLabel, lang)}
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm text-[var(--ink)] leading-relaxed">
                  {generatedBrief}
                </pre>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs sm:text-sm font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {copied
                      ? pickText(briefBuilder.copiedButton, lang)
                      : pickText(briefBuilder.copyButton, lang)}
                  </span>
                </button>

                <a
                  href={siteConfig.links.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] text-[var(--ink)] text-xs sm:text-sm font-medium rounded-sm transition-colors"
                >
                  <InstagramGlyph className="w-3.5 h-3.5" />
                  <span>{pickText(briefBuilder.sendViaIg, lang)}</span>
                </a>

                {mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] text-[var(--ink)] text-xs sm:text-sm font-medium rounded-sm transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{pickText(briefBuilder.sendViaEmail, lang)}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
