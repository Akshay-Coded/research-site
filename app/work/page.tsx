import type { Metadata } from "next";
import ProjectRows from "@/components/ProjectRows";
import { PageHeader, PageShell } from "@/components/PageHeader";
import { getSite } from "@/lib/site";

const intro =
  "Research and engineering projects, newest first. Each has a case study covering the problem, the approach and what came of it.";

export const metadata: Metadata = { title: "Work", description: intro, alternates: { canonical: "/work" } };

export default async function WorkPage() {
  const { allProjects } = await getSite();
  return (
    <PageShell>
      <PageHeader eyebrow="Index of work" title="Work" intro={intro} />
      <section aria-label="All projects" className="page-width">
        <div className="pb-24 lg:pb-32">
          <ProjectRows projects={allProjects} as="h2" />
        </div>
      </section>
    </PageShell>
  );
}
