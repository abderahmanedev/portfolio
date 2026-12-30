"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { CaseStudyBlocks } from "@/components/CaseStudyBlocks";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectCover } from "@/components/ProjectCover";
import { usePreferences } from "@/context/PreferencesContext";
import {
  projectCategories,
  type BadgeColor,
  type ProjectBadge,
  type ProjectItem,
} from "@/data/projects";
import { pickText, siteConfig } from "@/data/site";

interface ProjectCaseStudyViewProps {
  project: ProjectItem;
  prevProject: ProjectItem | null;
  nextProject: ProjectItem | null;
}

const badgeRightColorClasses: Record<BadgeColor, string> = {
  cyan: "bg-[#00b4d8] text-white",
  indigo: "bg-[#5865f2] text-white",
  amber: "bg-[#e08e00] text-white",
  blue: "bg-[#007ec6] text-white",
  red: "bg-[#dc2626] text-white",
  emerald: "bg-[#16a34a] text-white",
  zinc: "bg-[#3f3f46] text-white",
};

function ShieldBadge({ badge }: { badge: ProjectBadge }) {
  const rightClass = badgeRightColorClasses[badge.color];
  const content = (
    <span
      dir="ltr"
      className="inline-flex items-stretch font-mono text-[11px] font-bold uppercase tracking-wider overflow-hidden leading-none select-none"
    >
      <span className="bg-[#555555] text-white px-2.5 py-1.5 flex items-center">
        {badge.label}
      </span>
      <span className={`${rightClass} px-2.5 py-1.5 flex items-center`}>
        {badge.value}
      </span>
    </span>
  );

  if (badge.href) {
    return (
      <a
        href={badge.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex hover:brightness-110 transition-[filter]"
      >
        {content}
      </a>
    );
  }

  return content;
}

export function ProjectCaseStudyView({
  project,
  prevProject,
  nextProject,
}: ProjectCaseStudyViewProps) {
  const { lang } = usePreferences();
  const labels = siteConfig.projectsSection.caseStudyLabels;

  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;
  const ExternalArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
  const PrevIcon = lang === "ar" ? ChevronRight : ChevronLeft;
  const NextIcon = lang === "ar" ? ChevronLeft : ChevronRight;

  const categoryObj = projectCategories.find((c) => c.id === project.category);
  const categoryLabel = categoryObj
    ? pickText(categoryObj.label, lang)
    : project.category;

  const githubUrl =
    project.githubUrl?.trim() || project.repoUrl?.trim() || "";
  const liveUrl = project.liveUrl?.trim() || "";
  const titleHref = githubUrl || liveUrl;
  const displayUrlHint = titleHref
    ? titleHref.replace(/^https?:\/\/(?:www\.)?/i, "").replace(/\/+$/, "")
    : "";

  const baseBadges = project.badges ?? [];
  const hasGithubBadge = baseBadges.some(
    (b) => b.label.trim().toUpperCase() === "GITHUB"
  );
  const effectiveBadges: ProjectBadge[] =
    githubUrl && !hasGithubBadge
      ? [
          ...baseBadges,
          {
            label: "GITHUB",
            value: "SOURCE CODE",
            color: "red",
            href: githubUrl,
          },
        ]
      : baseBadges;

  const hasCaseStudyBlocks = Boolean(
    project.caseStudy && project.caseStudy.length > 0
  );

  const heroSrc =
    project.detailImage === undefined ? project.image : project.detailImage;
  const resolvedHeroSrc = heroSrc?.trim() ?? "";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Header />

      <main className="flex-1">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
          {/* Top Back Navigation */}
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--ink)] rounded-sm font-mono text-xs text-[var(--ink)] transition-colors"
            >
              <BackArrow className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{pickText(labels.backToProjects, lang)}</span>
            </Link>

            <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
              {project.year}
            </span>
          </div>

          {/* Centered GitHub README-Style Project Header */}
          <motion.header
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-center space-y-5"
          >
            {/* 1. Centered Clickable Title */}
            <div className="flex flex-col items-center">
              {titleHref ? (
                <a
                  href={titleHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={displayUrlHint}
                  className="group inline-flex flex-col items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink)] leading-[1.18] inline-flex flex-wrap items-center justify-center gap-2">
                    <span>{pickText(project.title, lang)}</span>
                    <ExternalArrow
                      className="w-5 h-5 text-[var(--muted)] opacity-60 group-hover:opacity-100 group-hover:text-[var(--accent)] transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </h1>
                  <span
                    dir="ltr"
                    className="font-mono text-xs text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors break-all"
                  >
                    {displayUrlHint}
                  </span>
                </a>
              ) : (
                <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[var(--ink)] leading-[1.18] text-center">
                  {pickText(project.title, lang)}
                </h1>
              )}
            </div>

            {/* 2. Thin Full-Width Divider */}
            <hr className="border-0 border-t border-[var(--border)] w-full" />

            {/* 3. Centered One-Line Tagline */}
            <p className="max-w-2xl mx-auto text-center text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              {pickText(project.summary, lang)}
            </p>

            {/* 4. Centered Borderless Flat Two-Tone Badges (for-the-badge Style) */}
            {effectiveBadges.length > 0 ? (
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {effectiveBadges.map((badge) => (
                  <ShieldBadge
                    key={`${badge.label}-${badge.value}`}
                    badge={badge}
                  />
                ))}
              </div>
            ) : null}
          </motion.header>

          {/* Hero Media Frame (16:9) — hidden when detailImage is null or resolved src is empty */}
          {resolvedHeroSrc ? (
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
                srcOverride={resolvedHeroSrc}
              />
            </motion.div>
          ) : null}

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
                  <span className="tabular-nums">{prevProject.year}</span>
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
                  <span className="tabular-nums">{nextProject.year}</span>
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
