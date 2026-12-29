"use client";

import Image from "next/image";
import { useState } from "react";
import { usePreferences } from "@/context/PreferencesContext";
import type { CaseStudyBlock } from "@/data/projects";
import { pickText, siteConfig } from "@/data/site";

export function parseYouTubeEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    let videoId = "";

    if (host === "youtu.be") {
      videoId = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") ?? "";
      } else if (
        parsed.pathname.startsWith("/embed/") ||
        parsed.pathname.startsWith("/shorts/")
      ) {
        videoId = parsed.pathname.split("/").filter(Boolean)[1] ?? "";
      }
    }

    if (!/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) {
      return null;
    }
    return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
  } catch {
    return null;
  }
}

function CaseStudyImage({
  src,
  caption,
  fallbackAlt,
  errorText,
}: {
  src: string;
  caption?: string;
  fallbackAlt: string;
  errorText: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="space-y-2.5">
      <div className="border border-[var(--border)] bg-[var(--surface)] rounded-sm overflow-hidden">
        {failed ? (
          <div className="aspect-video w-full swiss-grid-bg flex items-center justify-center p-6 text-center">
            <p className="font-mono text-xs text-[var(--muted)]">{errorText}</p>
          </div>
        ) : (
          <Image
            src={src}
            alt={caption || fallbackAlt}
            width={1600}
            height={900}
            className="w-full h-auto block"
            onError={() => setFailed(true)}
          />
        )}
      </div>

      {caption ? (
        <figcaption className="font-mono text-xs text-[var(--muted)] leading-relaxed">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function CaseStudyBlocks({
  blocks,
  projectTitle,
}: {
  blocks: CaseStudyBlock[];
  projectTitle: string;
}) {
  const { lang } = usePreferences();
  const labels = siteConfig.projectsSection.caseStudyLabels;

  return (
    <div className="space-y-8 sm:space-y-10">
      {blocks.map((block, idx) => {
        if (block.type === "text") {
          return (
            <section key={`text-${idx}`} className="space-y-3">
              {block.heading ? (
                <h2 className="font-mono text-xs sm:text-sm font-medium uppercase tracking-wider text-[var(--accent)]">
                  {pickText(block.heading, lang)}
                </h2>
              ) : null}
              <p className="text-base sm:text-[17px] text-[var(--ink)] leading-[1.8]">
                {pickText(block.body, lang)}
              </p>
            </section>
          );
        }

        if (block.type === "image") {
          const caption = block.caption ? pickText(block.caption, lang) : "";
          return (
            <CaseStudyImage
              key={`image-${idx}-${block.src}`}
              src={block.src}
              caption={caption}
              fallbackAlt={projectTitle}
              errorText={pickText(labels.mediaError, lang)}
            />
          );
        }

        if (block.type === "video") {
          const caption = block.caption ? pickText(block.caption, lang) : "";
          const embedUrl = block.youtubeUrl
            ? parseYouTubeEmbedUrl(block.youtubeUrl)
            : null;
          const localSrc = block.src?.trim() ?? "";

          return (
            <figure key={`video-${idx}`} className="space-y-2.5">
              <div className="aspect-video w-full border border-[var(--border)] bg-[var(--surface-recess)] rounded-sm overflow-hidden">
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={caption || projectTitle}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="w-full h-full border-0"
                  />
                ) : localSrc ? (
                  <video
                    src={localSrc}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <div className="w-full h-full swiss-grid-bg flex items-center justify-center p-6 text-center">
                    <p className="font-mono text-xs text-[var(--muted)]">
                      {pickText(labels.invalidVideo, lang)}
                    </p>
                  </div>
                )}
              </div>

              {caption ? (
                <figcaption className="font-mono text-xs text-[var(--muted)] leading-relaxed">
                  {caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }

        return null;
      })}
    </div>
  );
}
