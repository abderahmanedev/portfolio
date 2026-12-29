"use client";

import Image from "next/image";
import { useState } from "react";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText } from "@/data/site";
import type { ProjectItem } from "@/data/projects";

interface ProjectCoverProps {
  project: ProjectItem;
  categoryLabel: string;
  variant?: "card" | "hero";
}

export function ProjectCover({
  project,
  categoryLabel,
  variant = "card",
}: ProjectCoverProps) {
  const { lang } = usePreferences();
  const [imgFailed, setImgFailed] = useState(false);
  const imageSrc = project.image?.trim() ?? "";
  const showImage = Boolean(imageSrc) && !imgFailed;

  const isHero = variant === "hero";
  const frameClass = isHero
    ? "aspect-video w-full border border-[var(--border)] rounded-sm"
    : "h-44 sm:h-48 w-full border-b border-[var(--border)]";

  if (showImage) {
    return (
      <div
        className={`relative overflow-hidden bg-[var(--surface-recess)] ${frameClass}`}
      >
        <Image
          src={imageSrc}
          alt={
            project.imageAlt
              ? pickText(project.imageAlt, lang)
              : pickText(project.title, lang)
          }
          fill
          priority={isHero}
          sizes={
            isHero
              ? "(max-width: 1024px) 100vw, 896px"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
          }
          className="object-cover"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[var(--surface-recess)] swiss-grid-bg flex flex-col justify-between ${
        isHero ? "p-6 sm:p-8" : "p-5"
      } ${frameClass}`}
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
          <p className="font-mono text-[11px] sm:text-xs tracking-wider uppercase text-[var(--muted)]">
            {pickText(project.metaTag, lang)}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={`font-mono font-medium leading-none text-[var(--ink)] opacity-85 tabular-nums select-none ${
            isHero ? "text-5xl sm:text-7xl" : "text-4xl sm:text-5xl"
          }`}
        >
          {project.index}
        </span>
      </div>
    </div>
  );
}
