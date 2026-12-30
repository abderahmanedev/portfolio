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
  srcOverride?: string;
}

export function ProjectCover({
  project,
  categoryLabel,
  variant = "card",
  srcOverride,
}: ProjectCoverProps) {
  const { lang } = usePreferences();
  const [imgFailed, setImgFailed] = useState(false);

  const isHero = variant === "hero";
  const imageSrc = (srcOverride ?? project.image)?.trim() ?? "";
  const showImage = Boolean(imageSrc) && !imgFailed;

  const aspectStyle = isHero
    ? { aspectRatio: "16 / 9" }
    : { aspectRatio: "1039 / 359" };

  const frameClass = isHero
    ? "w-full shrink-0 border border-[var(--border)] rounded-sm"
    : "w-full shrink-0 border-b border-[var(--border)]";

  if (showImage) {
    return (
      <div
        className={`relative overflow-hidden bg-[var(--surface-recess)] ${frameClass}`}
        style={aspectStyle}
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
          className="object-cover object-center"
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
      style={aspectStyle}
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

      {/* Bottom technical metadata + Signal Red accent line */}
      <div>
        <div className="h-[2px] w-10 bg-[var(--accent)] mb-2.5" />
        <p className="font-mono text-[11px] sm:text-xs tracking-wider uppercase text-[var(--muted)]">
          {pickText(project.metaTag, lang)}
        </p>
      </div>
    </div>
  );
}
