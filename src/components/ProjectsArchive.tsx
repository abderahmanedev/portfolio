"use client";

import { motion } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { ProjectCover } from "@/components/ProjectCover";
import { ProjectModal } from "@/components/ProjectModal";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText, siteConfig } from "@/data/site";
import {
  projectCategories,
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";

export function ProjectsArchive() {
  const { lang } = usePreferences();
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>(
    "all"
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { index, label, title, subtitle, modalLabels } =
    siteConfig.projectsSection;
  const DirectionalArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  const counts = useMemo(() => {
    const map: Record<"all" | ProjectCategory, number> = {
      all: projectsData.length,
      "web-python": 0,
      minecraft: 0,
      automation: 0,
      content: 0,
    };
    for (const item of projectsData) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projectsData;
    return projectsData.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const selectedProject: ProjectItem | null = useMemo(() => {
    if (!selectedId) return null;
    return projectsData.find((p) => p.id === selectedId) ?? null;
  }, [selectedId]);

  const handleClose = useCallback(() => {
    setSelectedId(null);
  }, []);

  const handleNavigate = useCallback(
    (direction: "prev" | "next") => {
      if (!selectedId || filteredProjects.length < 2) return;
      const currentIndex = filteredProjects.findIndex(
        (p) => p.id === selectedId
      );
      const baseIndex = currentIndex === -1 ? 0 : currentIndex;
      const nextIndex =
        direction === "next"
          ? (baseIndex + 1) % filteredProjects.length
          : (baseIndex - 1 + filteredProjects.length) %
            filteredProjects.length;
      setSelectedId(filteredProjects[nextIndex].id);
    },
    [selectedId, filteredProjects]
  );

  const getCategoryLabel = useCallback(
    (category: ProjectCategory) => {
      const found = projectCategories.find((c) => c.id === category);
      return found ? pickText(found.label, lang) : category;
    },
    [lang]
  );

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={index}
          label={pickText(label, lang)}
          title={pickText(title, lang)}
          subtitle={pickText(subtitle, lang)}
        />

        {/* Horizontal Filter Bar */}
        <Reveal className="mb-8">
          <div
            role="tablist"
            aria-label={pickText(label, lang)}
            className="flex flex-wrap items-center gap-2"
          >
            {projectCategories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 border rounded-sm text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--accent)] border-[var(--accent)] text-white"
                      : "bg-[var(--surface)] border-[var(--border)] text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  <span>{pickText(cat.label, lang)}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums px-1.5 py-0.5 rounded-[2px] ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[var(--surface-recess)] text-[var(--muted)]"
                    }`}
                  >
                    {counts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project, idx) => {
            const categoryLabel = getCategoryLabel(project.category);
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] rounded-sm transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className="text-start flex flex-col flex-1 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <ProjectCover
                    project={project}
                    categoryLabel={categoryLabel}
                    compact
                  />

                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5 w-full">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-2.5">
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="text-[var(--accent)] font-medium tabular-nums">
                            {project.index}
                          </span>
                          <span
                            aria-hidden="true"
                            className="text-[var(--border)]"
                          >
                            /
                          </span>
                          <span className="text-[var(--muted)] uppercase">
                            {categoryLabel}
                          </span>
                        </div>

                        <DirectionalArrow
                          className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-heading text-lg sm:text-xl font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors mb-2">
                        {pickText(project.title, lang)}
                      </h3>

                      <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-2">
                        {pickText(project.summary, lang)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2 py-0.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] rounded-[2px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors">
                        {pickText(modalLabels.inspect, lang)}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={handleClose}
        onNavigate={handleNavigate}
        hasMultiple={filteredProjects.length > 1}
      />
    </section>
  );
}
