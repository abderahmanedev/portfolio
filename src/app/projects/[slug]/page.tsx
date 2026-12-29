import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
      title: `${project.title.en} — Eng Abderrahmane`,
      description: project.summary.en,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({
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
