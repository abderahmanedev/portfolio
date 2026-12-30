import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectCaseStudyView } from "@/components/ProjectCaseStudyView";
import { projectsData } from "@/data/projects";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.title.en} | ${project.title.ar}`,
    description: `${project.summary.en} ${project.summary.ar}`,
    openGraph: {
      title: `${project.title.en} — Abderrahmane Djouama`,
      description: project.summary.en,
      type: "article",
    },
  };
}

function ProjectCaseStudySkeleton() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="h-9 w-36 bg-[var(--surface)] border border-[var(--border)] rounded-sm" />
      <div className="space-y-4 text-center">
        <div className="h-10 w-64 mx-auto bg-[var(--surface)] border border-[var(--border)] rounded-sm" />
        <hr className="border-0 border-t border-[var(--border)] w-full" />
        <div className="h-5 max-w-xl mx-auto bg-[var(--surface)] border border-[var(--border)] rounded-sm" />
      </div>
      <div className="aspect-video w-full bg-[var(--surface)] border border-[var(--border)] rounded-sm" />
    </div>
  );
}

async function ProjectCaseStudyLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projectsData.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projectsData[currentIndex];
  const hasMultiple = projectsData.length > 1;
  const prevProject = hasMultiple
    ? projectsData[
        (currentIndex - 1 + projectsData.length) % projectsData.length
      ]
    : null;
  const nextProject = hasMultiple
    ? projectsData[(currentIndex + 1) % projectsData.length]
    : null;

  return (
    <ProjectCaseStudyView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<ProjectCaseStudySkeleton />}>
          <ProjectCaseStudyLoader params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
