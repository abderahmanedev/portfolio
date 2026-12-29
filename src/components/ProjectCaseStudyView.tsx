"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { CaseStudyBlocks } from "@/components/CaseStudyBlocks";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectCover } from "@/components/ProjectCover";
import { usePreferences } from "@/context/PreferencesContext";
import { projectCategories, type ProjectItem } from "@/data/projects";
import { pickText, siteConfig } from "@/data/site";

interface ProjectCaseStudyViewProps {
  project: ProjectItem;
  prevProject: ProjectItem | null;
  nextProject: ProjectItem | null;
}

export function ProjectCaseStudyView({
  project,
  prevProject,
  nextProject,
}: ProjectCaseStudyViewProps) {
  const { lang } = usePreferences();
  const labels = siteConfig.projectsSection.caseStudyLabels;

  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;
  const DirectionalArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
  const PrevIcon = lang === "ar" ? ChevronRight : ChevronLeft;
  const NextIcon = lang === "ar" ? ChevronLeft : ChevronRight;

  const categoryObj = projectCategories.find((c) => c.id === project.category);
  const categoryLabel = categoryObj
    ? pickText(categoryObj.label, lang)
    : project.category;

  const liveUrl = project.liveUrl?.trim() ?? "";
  const repoUrl = project.repoUrl?.trim() ?? "";
  const hasCaseStudyBlocks = Boolean(
    project.caseStudy && project.caseStudy.length > 0
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Header />

      <main className="flex-1">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
          {/* Top Back Navigation */}
          <div>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--ink)] rounded-sm font-mono text-xs text-[var(--ink)] transition-colors"
            >
              <BackArrow className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{pickText(labels.backToProjects, lang)}</span>
            </Link>
          </div>

          {/* Editorial Project Header */}
          <motion.header
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="text-[var(--accent)] font-medium tabular-nums">
                {project.index}
              </span>
              <span aria-hidden="true" className="text-[var(--border)]">
                /
              </span>
              <span className="px-2.5 py-0.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] uppercase rounded-[2px]">
                {categoryLabel}
              </span>
              <span aria-hidden="true" className="text-[var(--border)]">
                ·
              </span>
              <span className="text-[var(--muted)] tabular-nums">
                {project.year}
              </span>
              <span aria-hidden="true" className="text-[var(--border)]">
                ·
              </span>
              <span className="text-[var(--muted)] uppercase">
                {pickText(labels.caseStudyTag, lang)}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[var(--ink)] leading-[1.18]">
              {pickText(project.title, lang)}
            </h1>

            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              {pickText(project.summary, lang)}
            </p>

            {/* Metadata & Tech Stack Strip */}
            <div className="border border-[var(--border)] bg-[var(--surface)] rounded-sm divide-y divide-[var(--border)]">
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                    {pickText(labels.role, lang)}
                  </div>
                  <div className="text-sm font-medium text-[var(--ink)]">
                    {pickText(project.role, lang)}
                  </div>
                </div>

                {liveUrl || repoUrl ? (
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
                        <DirectionalArrow
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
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
                ) : null}
              </div>

              <div className="p-4 sm:p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] mb-2.5">
                  {pickText(labels.stack, lang)}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] rounded-[2px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.header>

          {/* Hero Media Frame (16:9) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ProjectCover
              project={project}
              categoryLabel={categoryLabel}
              variant="hero"
            />
          </motion.div>

          {/* Vertical Case Study Stream or Graceful Fallback */}
          <div className="pt-2 space-y-10">
            {hasCaseStudyBlocks && project.caseStudy ? (
              <CaseStudyBlocks
                blocks={project.caseStudy}
                projectTitle={pickText(project.title, lang)}
              />
            ) : (
              <div className="space-y-8">
                {project.fullDescription ? (
                  <section className="space-y-3">
                    <h2 className="font-mono text-xs sm:text-sm font-medium uppercase tracking-wider text-[var(--accent)]">
                      {pickText(labels.overview, lang)}
                    </h2>
                    <p className="text-base sm:text-[17px] text-[var(--ink)] leading-[1.8]">
                      {pickText(project.fullDescription, lang)}
                    </p>
                  </section>
                ) : (
                  <>
                    <section className="space-y-3">
                      <h2 className="font-mono text-xs sm:text-sm font-medium uppercase tracking-wider text-[var(--accent)]">
                        {pickText(labels.challenge, lang)}
                      </h2>
                      <p className="text-base sm:text-[17px] text-[var(--ink)] leading-[1.8]">
                        {pickText(project.problem, lang)}
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h2 className="font-mono text-xs sm:text-sm font-medium uppercase tracking-wider text-[var(--accent)]">
                        {pickText(labels.solution, lang)}
                      </h2>
                      <p className="text-base sm:text-[17px] text-[var(--ink)] leading-[1.8]">
                        {pickText(project.solution, lang)}
                      </p>
                    </section>
                  </>
                )}
              </div>
            )}

            {/* Key Highlights Checklist */}
            {project.highlights[lang].length > 0 ? (
              <section className="border border-[var(--border)] bg-[var(--surface)] rounded-sm p-5 sm:p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] mb-4">
                  {pickText(labels.highlights, lang)}
                </h2>
                <ul className="space-y-3">
                  {project.highlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--ink)] leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 bg-[var(--accent)] mt-2.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {/* Bottom Previous / Next Continuous Navigation */}
          {prevProject && nextProject ? (
            <nav
              aria-label="Project navigation"
              className="pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] rounded-sm p-5 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1 uppercase">
                    <PrevIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{pickText(labels.prevProject, lang)}</span>
                  </span>
                  <span className="text-[var(--accent)] tabular-nums">
                    {prevProject.index}
                  </span>
                </div>
                <div className="font-heading text-base font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {pickText(prevProject.title, lang)}
                </div>
              </Link>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="group border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] rounded-sm p-5 transition-colors flex flex-col justify-between gap-3 text-end"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
                  <span className="text-[var(--accent)] tabular-nums">
                    {nextProject.index}
                  </span>
                  <span className="inline-flex items-center gap-1 uppercase">
                    <span>{pickText(labels.nextProject, lang)}</span>
                    <NextIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="font-heading text-base font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {pickText(nextProject.title, lang)}
                </div>
              </Link>
            </nav>
          ) : null}
        </article>
      </main>

      <Footer />
    </div>
  );
}
