import type { Metadata } from "next";
import ProjectRows from "@/components/ProjectRows";
import { PageHeader, PageShell } from "@/components/PageHeader";
import { getSite } from "@/lib/site";

const intro =
  "Research and engineering projects, newest first. Each has a case study: the problem, what I did, and what came of it.";

export const metadata: Metadata = { title: "Work", description: intro, alternates: { canonical: "/work" } };

export default async function WorkPage() {
  const { allProjects } = await getSite();
  const years = allProjects.map((p) => Number(p.year));
  const writeUps = allProjects.filter((p) => p.links.some((l) => l.label === "Write-up")).length;
  return (
    <PageShell>
      <PageHeader
        eyebrow="Index of work"
        title="Work"
        intro={intro}
        aside={
          <p>
            {allProjects.length} projects, {Math.min(...years)} to {Math.max(...years)}. {writeUps} have a longer write-up
            under <a href="/notes" className="link">Writing</a>.
          </p>
        }
      />
      <section aria-label="All projects" className="page-width">
        <div className="pb-24 lg:pb-32">
          <ProjectRows projects={allProjects} as="h2" />
        </div>
      </section>
    </PageShell>
  );
}
