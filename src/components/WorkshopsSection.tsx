"use client";

import {
  ArrowUpLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Maximize2,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Reveal } from "@/components/Reveal";
import { usePreferences } from "@/context/PreferencesContext";
import { pickText, siteConfig } from "@/data/site";
import { workshopsData, type WorkshopPhoto } from "@/data/workshops";

const emptySubscribe = () => () => {};

interface LightboxState {
  photos: WorkshopPhoto[];
  index: number;
}

export function WorkshopsSection() {
  const { lang } = usePreferences();
  const labels = siteConfig.journeySection.workshops;

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const activePhoto =
    lightbox &&
    lightbox.index >= 0 &&
    lightbox.index < lightbox.photos.length &&
    lightbox.photos[lightbox.index]?.src
      ? lightbox.photos[lightbox.index]
      : null;

  const isLightboxOpen = Boolean(mounted && activePhoto);

  const markFailed = useCallback((src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const stepLightbox = useCallback((direction: -1 | 1) => {
    setLightbox((prev) => {
      if (!prev || prev.photos.length < 2) return prev;
      const total = prev.photos.length;
      const nextIndex = (prev.index + direction + total) % total;
      return { ...prev, index: nextIndex };
    });
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(lang === "ar" ? -1 : 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(lang === "ar" ? 1 : -1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isLightboxOpen, lang, closeLightbox, stepLightbox]);

  if (workshopsData.length === 0) return null;

  const DirectionalArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  const activeFailed = activePhoto ? Boolean(failedSrcs[activePhoto.src]) : false;
  const activeAlt = activePhoto ? pickText(activePhoto.alt, lang) : "";
  const totalPhotos = lightbox?.photos.length ?? 0;
  const activeNumber = lightbox ? lightbox.index + 1 : 0;

  return (
    <div id="workshops" className="mt-14 pt-12 border-t border-[var(--border)]">
      {/* Sub-section Header (no serial index numbers) */}
      <Reveal className="mb-8 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
          <span
            className="w-2 h-2 bg-[var(--accent)] shrink-0"
            aria-hidden="true"
          />
          <span>{pickText(labels.label, lang)}</span>
        </div>
        <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[var(--ink)] leading-snug">
          {pickText(labels.title, lang)}
        </h3>
      </Reveal>

      {/* Workshops List */}
      <div className="space-y-6">
        {workshopsData.map((workshop, idx) => {
          const gridCols =
            workshop.photos.length >= 4
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              : "grid-cols-1 sm:grid-cols-3";

          const isStringDate = typeof workshop.date === "string";
          const dateText =
            typeof workshop.date === "string"
              ? workshop.date
              : pickText(workshop.date, lang);

          const rawCoverageUrl = workshop.coverageUrl?.trim() ?? "";
          const coverageUrl =
            rawCoverageUrl && !rawCoverageUrl.startsWith("PASTE_")
              ? rawCoverageUrl
              : "";

          return (
            <Reveal
              key={workshop.id}
              delay={idx * 0.05}
              className="bg-[var(--surface)] border border-[var(--border)] rounded-sm p-5 sm:p-6 space-y-5"
            >
              {/* Top Meta Row: Date // Location // Role */}
              <div className="pb-3.5 border-b border-[var(--border)] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[var(--muted)]">
                <span
                  dir={isStringDate ? "ltr" : undefined}
                  className="inline-block text-[var(--accent)] font-medium tabular-nums"
                >
                  {dateText}
                </span>
                <span aria-hidden="true" className="text-[var(--border)]">
                  {"//"}
                </span>
                <span className="text-[var(--ink)]">
                  {pickText(workshop.location, lang)}
                </span>
                {workshop.organizer ? (
                  <>
                    <span aria-hidden="true" className="text-[var(--border)]">
                      {"//"}
                    </span>
                    <span className="text-[var(--ink)]">
                      {pickText(workshop.organizer, lang)}
                    </span>
                  </>
                ) : null}
                <span aria-hidden="true" className="text-[var(--border)]">
                  {"//"}
                </span>
                <span>{pickText(workshop.role, lang)}</span>
              </div>

              {/* Title, Summary, Topics */}
              <div className="space-y-3">
                <h4 className="font-heading text-lg sm:text-xl font-semibold text-[var(--ink)]">
                  {pickText(workshop.title, lang)}
                </h4>

                <p className="text-sm sm:text-[15px] text-[var(--muted)] leading-relaxed max-w-3xl">
                  {pickText(workshop.summary, lang)}
                </p>

                {workshop.topics.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {workshop.topics.map((topic) => (
                      <span
                        key={topic}
                        className="text-xs font-medium px-2.5 py-0.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] rounded-[2px]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Responsive Photo Strip */}
              {workshop.photos.length > 0 ? (
                <div className={`grid ${gridCols} gap-3 pt-1`}>
                  {workshop.photos.map((photo, photoIdx) => {
                    const isFailed = Boolean(failedSrcs[photo.src]);
                    const altText = pickText(photo.alt, lang);
                    const customPos = photo.objectPosition?.trim();
                    const objectPosClass =
                      customPos && customPos.startsWith("object-")
                        ? customPos
                        : customPos
                          ? ""
                          : "object-center";
                    const objectPosStyle =
                      customPos && !customPos.startsWith("object-")
                        ? { objectPosition: customPos }
                        : undefined;

                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => {
                          if (!photo?.src) return;
                          setLightbox({
                            photos: workshop.photos,
                            index: photoIdx,
                          });
                        }}
                        aria-label={`${pickText(labels.openPhoto, lang)}: ${altText}`}
                        className="group relative w-full shrink-0 overflow-hidden border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface-recess)] rounded-[2px] cursor-pointer transition-colors text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        style={{ aspectRatio: "16 / 10" }}
                      >
                        {!isFailed ? (
                          <>
                            <Image
                              src={photo.src}
                              alt={altText}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 380px"
                              style={objectPosStyle}
                              className={`object-cover ${objectPosClass} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
                              onError={() => markFailed(photo.src)}
                            />
                            <span
                              aria-hidden="true"
                              className="absolute bottom-2 end-2 w-7 h-7 bg-[var(--surface)] border border-[var(--border)] rounded-[2px] flex items-center justify-center text-[var(--ink)] opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                            </span>
                          </>
                        ) : (
                          <div className="w-full h-full swiss-grid-bg flex flex-col items-center justify-center p-4 text-center gap-2">
                            <ImageIcon
                              className="w-5 h-5 text-[var(--muted)]"
                              aria-hidden="true"
                            />
                            <span
                              dir="ltr"
                              className="text-xs font-medium text-[var(--muted)] break-all"
                            >
                              {photo.src}
                            </span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {coverageUrl ? (
                <div className="pt-1">
                  <a
                    href={coverageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>{pickText(labels.coverageLink, lang)}</span>
                    <DirectionalArrow
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              ) : null}
            </Reveal>
          );
        })}
      </div>

      {/* Image Lightbox Modal (portaled to document.body with explicit inline styles) */}
      {isLightboxOpen && activePhoto
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={activeAlt}
              dir={lang === "ar" ? "rtl" : "ltr"}
              onClick={(e) => {
                if (e.target === e.currentTarget) closeLightbox();
              }}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 99999,
                backgroundColor: "rgba(0, 0, 0, 0.92)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
                opacity: 1,
                visibility: "visible",
              }}
            >
              {/* Photo counter */}
              <div
                dir="ltr"
                style={{
                  position: "fixed",
                  top: "24px",
                  left: "24px",
                  zIndex: 100000,
                  fontFamily:
                    'var(--font-inter), var(--font-arabic), system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif',
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "rgba(255, 255, 255, 0.78)",
                  fontVariantNumeric: "tabular-nums",
                  pointerEvents: "none",
                }}
              >
                {activeNumber} / {totalPhotos}
              </div>

              {/* Close button */}
              <button
                ref={closeBtnRef}
                aria-label={pickText(labels.closeLightbox, lang)}
                onClick={closeLightbox}
                style={{
                  position: "fixed",
                  top: "16px",
                  right: "16px",
                  zIndex: 100000,
                  width: "40px",
                  height: "40px",
                  borderRadius: "9999px",
                  background: "rgba(255,255,255,0.15)",
                  color: "#fff",
                  fontSize: "22px",
                  lineHeight: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
                type="button"
              >
                ×
              </button>

              {/* Prev / Next navigation buttons */}
              {totalPhotos > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(lang === "ar" ? 1 : -1)}
                    aria-label={
                      lang === "ar"
                        ? pickText(labels.nextPhoto, lang)
                        : pickText(labels.prevPhoto, lang)
                    }
                    style={{
                      position: "fixed",
                      top: "50%",
                      left: "16px",
                      transform: "translateY(-50%)",
                      zIndex: 100000,
                      width: "42px",
                      height: "42px",
                      borderRadius: "2px",
                      background: "rgba(23, 23, 21, 0.85)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      border: "1px solid rgba(255,255,255,0.25)",
                    }}
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => stepLightbox(lang === "ar" ? -1 : 1)}
                    aria-label={
                      lang === "ar"
                        ? pickText(labels.prevPhoto, lang)
                        : pickText(labels.nextPhoto, lang)
                    }
                    style={{
                      position: "fixed",
                      top: "50%",
                      right: "16px",
                      transform: "translateY(-50%)",
                      zIndex: 100000,
                      width: "42px",
                      height: "42px",
                      borderRadius: "2px",
                      background: "rgba(23, 23, 21, 0.85)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      border: "1px solid rgba(255,255,255,0.25)",
                    }}
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}

              {/* Enlarged Image or Fallback */}
              {!activeFailed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt={activeAlt}
                  src={activePhoto.src}
                  onError={() => markFailed(activePhoto.src)}
                  style={{
                    maxWidth: "90vw",
                    maxHeight: "82vh",
                    width: "auto",
                    height: "auto",
                    objectFit: "contain",
                    display: "block",
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                    backgroundColor: "#0E0E0D",
                  }}
                />
              ) : (
                <div
                  style={{
                    maxWidth: "640px",
                    width: "100%",
                    padding: "32px 24px",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    backgroundColor: "#171715",
                    color: "#F2F0EA",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <ImageIcon
                    className="w-7 h-7"
                    style={{ color: "#8F8C84" }}
                    aria-hidden="true"
                  />
                  <p
                    style={{
                      fontFamily:
                        'var(--font-inter), var(--font-arabic), system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif',
                      fontSize: "13px",
                      color: "#8F8C84",
                      margin: 0,
                    }}
                  >
                    {pickText(labels.photoPlaceholder, lang)}:{" "}
                    <span dir="ltr" style={{ color: "#F2F0EA" }}>
                      public{activePhoto.src}
                    </span>
                  </p>
                </div>
              )}

              {/* Caption */}
              {activeAlt ? (
                <p
                  style={{
                    marginTop: "14px",
                    marginBottom: 0,
                    maxWidth: "min(90vw, 760px)",
                    color: "#F2F0EA",
                    fontSize: "14px",
                    lineHeight: 1.6,
                    textAlign: "center",
                  }}
                >
                  {activeAlt}
                </p>
              ) : null}
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
