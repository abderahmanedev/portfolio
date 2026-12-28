"use client";

import Image from "next/image";
import { useState } from "react";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText } from "@/data/site";
import type { ProjectItem } from "@/data/projects";

interface ProjectCoverProps {
  project: ProjectItem;
  categoryLabel: string;
  compact?: boolean;
}

export function ProjectCover({
  project,
  categoryLabel,
  compact = false,
}: ProjectCoverProps) {
  const { lang } = usePreferences();
  const [imgFailed, setImgFailed] = useState(false);
  const imageSrc = project.image?.trim() ?? "";
  const showImage = Boolean(imageSrc) && !imgFailed;

  if (showImage) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-recess)] ${
          compact ? "h-44 sm:h-48" : "h-48 sm:h-56"
        }`}
      >
        <Image
          src={imageSrc}
          alt={
            project.imageAlt
              ? pickText(project.imageAlt, lang)
              : pickText(project.title, lang)
          }
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
          className="object-cover"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-recess)] swiss-grid-bg flex flex-col justify-between p-5 ${
        compact ? "h-44 sm:h-48" : "h-48 sm:h-56"
      }`}
    >
      {/* Top technical header row */}
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] rounded-[2px]">
          {categoryLabel}
        </span>
        <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
          {project.year}
        </span>
      </div>

      {/* Bottom typographic index + Signal Red accent line */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="h-[2px] w-10 bg-[var(--accent)] mb-2.5" />
          <p className="font-mono text-[11px] tracking-wider uppercase text-[var(--muted)]">
            {pickText(project.metaTag, lang)}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="font-mono text-4xl sm:text-5xl font-medium leading-none text-[var(--ink)] opacity-85 tabular-nums select-none"
        >
          {project.index}
        </span>
      </div>
    </div>
  );
}
