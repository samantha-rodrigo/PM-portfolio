// Detail page for one project. Same pattern as the case study detail pages:
// content lives in lib/content.ts, this file just looks up the right entry.
import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

const project = PROJECTS.find((p) => p.slug === "cardtown-quest")!;

export const metadata: Metadata = pageMetadata({
  title: `${project.title} — Samantha Rodrigo`,
  description: "A story-driven isometric game that teaches young adults to manage their first credit card.",
  path: `/projects/${project.slug}`,
});

export default function CardtownQuestPage() {
  return (
    <section className="mx-auto max-w-[1000px] px-6 py-16 sm:py-24">
      <Link href="/projects" className="group mb-6 inline-block py-2 text-sm text-muted hover:text-accent">
        <span className="arrow-nudge-left">&larr;</span> Back to Projects
      </Link>
      <Reveal>
        <ProjectCard project={project} />
      </Reveal>
    </section>
  );
}
