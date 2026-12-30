"use client";

import { Reveal } from "@/components/Reveal";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-8 pb-5 border-b border-[var(--border)] flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--muted)] mb-2.5">
          <span className="text-[var(--accent)] font-semibold tabular-nums">
            {index}
          </span>
          <span aria-hidden="true" className="text-[var(--border)]">
            /
          </span>
          <span>{label}</span>
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[var(--ink)] leading-snug">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
