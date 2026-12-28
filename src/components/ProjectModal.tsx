"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { ProjectCover } from "@/components/ProjectCover";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText, siteConfig } from "@/data/site";
import { projectCategories, type ProjectItem } from "@/data/projects";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
  hasMultiple: boolean;
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
  hasMultiple,
}: ProjectModalProps) {
  const { lang } = usePreferences();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const labels = siteConfig.projectsSection.modalLabels;
  const DirectionalArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
  const PrevIcon = lang === "ar" ? ChevronRight : ChevronLeft;
  const NextIcon = lang === "ar" ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  const categoryObj = project
    ? projectCategories.find((c) => c.id === project.category)
    : undefined;
  const categoryLabel = categoryObj ? pickText(categoryObj.label, lang) : "";

  const liveUrl = project?.liveUrl?.trim() ?? "";
  const repoUrl = project?.repoUrl?.trim() ?? "";

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`modal-title-${project.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[var(--surface)] border border-[var(--border)] rounded-sm text-[var(--ink)]"
          >
            {/* Top Modal Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface)]">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
                <span className="text-[var(--accent)] font-medium tabular-nums">
                  {project.index}
                </span>
                <span aria-hidden="true" className="text-[var(--border)]">
                  /
                </span>
                <span className="text-[var(--muted)]">{categoryLabel}</span>
                <span aria-hidden="true" className="text-[var(--border)]">
                  ·
                </span>
                <span className="text-[var(--muted)] tabular-nums">
                  {project.year}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={pickText(labels.close, lang)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] rounded-sm font-mono text-xs text-[var(--ink)] transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">ESC</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Preview Cover / Technical Plate */}
            <ProjectCover project={project} categoryLabel={categoryLabel} />

            {/* Modal Content */}
            <div className="p-5 sm:p-7 space-y-6">
              <div>
                <h3
                  id={`modal-title-${project.id}`}
                  className="font-heading text-2xl sm:text-3xl font-bold text-[var(--ink)] mb-2.5"
                >
                  {pickText(project.title, lang)}
                </h3>
                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  {pickText(project.summary, lang)}
                </p>
              </div>

              {/* Metadata Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border)] bg-[var(--bg)] rounded-sm">
                <div className="p-3.5 border-b sm:border-b-0 sm:border-e border-[var(--border)]">
                  <div className="font-mono text-[11px] uppercase text-[var(--muted)] mb-1">
                    {pickText(labels.role, lang)}
                  </div>
                  <div className="text-sm font-medium text-[var(--ink)]">
                    {pickText(project.role, lang)}
                  </div>
                </div>
                <div className="p-3.5 border-b sm:border-b-0 sm:border-e border-[var(--border)]">
                  <div className="font-mono text-[11px] uppercase text-[var(--muted)] mb-1">
                    {pickText(labels.category, lang)}
                  </div>
                  <div className="text-sm font-medium text-[var(--ink)]">
                    {categoryLabel}
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="font-mono text-[11px] uppercase text-[var(--muted)] mb-1">
                    {pickText(labels.year, lang)}
                  </div>
                  <div className="font-mono text-sm font-medium text-[var(--ink)] tabular-nums">
                    {project.year}
                  </div>
                </div>
              </div>

              {/* Problem / Solution Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="border border-[var(--border)] bg-[var(--bg)] p-4 rounded-sm">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-2">
                    {pickText(labels.challenge, lang)}
                  </h4>
                  <p className="text-sm text-[var(--ink)] leading-relaxed">
                    {pickText(project.problem, lang)}
                  </p>
                </div>

                <div className="border border-[var(--border)] bg-[var(--bg)] p-4 rounded-sm">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-2">
                    {pickText(labels.solution, lang)}
                  </h4>
                  <p className="text-sm text-[var(--ink)] leading-relaxed">
                    {pickText(project.solution, lang)}
                  </p>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="border-t border-[var(--border)] pt-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] mb-3">
                  {pickText(labels.highlights, lang)}
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink)] leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 bg-[var(--accent)] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Stack */}
              <div className="border-t border-[var(--border)] pt-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] mb-3">
                  {pickText(labels.stack, lang)}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Optional Live / Repo Links + Prev/Next Navigation */}
              <div className="border-t border-[var(--border)] pt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {liveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs sm:text-sm font-semibold rounded-sm transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{pickText(labels.liveLink, lang)}</span>
                      <DirectionalArrow className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {repoUrl ? (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] text-[var(--ink)] text-xs sm:text-sm font-medium rounded-sm transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{pickText(labels.repoLink, lang)}</span>
                    </a>
                  ) : null}
                </div>

                {hasMultiple ? (
                  <div className="flex items-center gap-2 ms-auto">
                    <button
                      type="button"
                      onClick={() => onNavigate("prev")}
                      className="inline-flex items-center gap-1 px-3 py-1.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] rounded-sm font-mono text-xs text-[var(--ink)] transition-colors cursor-pointer"
                    >
                      <PrevIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{pickText(labels.prev, lang)}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate("next")}
                      className="inline-flex items-center gap-1 px-3 py-1.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)] rounded-sm font-mono text-xs text-[var(--ink)] transition-colors cursor-pointer"
                    >
                      <span>{pickText(labels.next, lang)}</span>
                      <NextIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
