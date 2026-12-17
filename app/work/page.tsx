import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, PageShell } from "@/components/PageHeader";
import { getSite } from "@/lib/site";

const intro =
  "Research and engineering projects, newest first. Each has a case study covering the problem, the approach and what came of it.";

export const metadata: Metadata = { title: "Work", description: intro, alternates: { canonical: "/work" } };

const cols = "lg:grid-cols-[4.5rem_minmax(0,1fr)_10rem_15rem_7rem]";

export default async function WorkPage() {
  const { allProjects } = await getSite();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Index of work"
        title="Work"
        intro={intro}
      />
      <section aria-label="All projects" className="page-width">
        <div className="pb-16 lg:pb-24">
          <div className={`mono-meta hidden gap-x-6 border-b border-ink px-4 pb-2 lg:grid ${cols}`} aria-hidden="true">
            <span>No.</span>
            <span>Project</span>
            <span>Type</span>
            <span>Result</span>
            <span>Links</span>
          </div>
          <ul>
            {allProjects.map((p) => (
              <li key={p.id} className={`row-hover grid grid-cols-[4.5rem_1fr] gap-x-6 gap-y-2 border-b border-rule px-3 py-8 transition-colors duration-150 sm:px-4 hover:bg-plate/60 ${cols}`}>
                <p className="mono-meta pt-[6px] text-oxblood">
                  {p.id}
                  <span className="block text-graphite">{p.year}</span>
                </p>
                <div>
                  <h2 className="font-serif text-[1.75rem] leading-tight">
                    <Link href={`/work/${p.slug}`} className="row-title inline-block">
                      {p.title} <span className="row-arrow text-[1.2rem]" aria-hidden="true">→</span>
                    </Link>
                  </h2>
                  <p className="mt-2 max-w-[36rem] text-[0.9875rem] leading-[1.6]">{p.summary}</p>
                  <p className="mono-meta mt-2">{p.stack}</p>
                </div>
                <p className="mono-meta col-start-2 pt-[6px] text-ink lg:col-start-auto">{p.kind}</p>
                <p className="col-start-2 pt-[3px] font-serif text-[1.15rem] leading-snug lg:col-start-auto">{p.result}</p>
                <ul className="col-start-2 flex flex-wrap gap-x-5 pt-[4px] text-[0.9375rem] lg:col-start-auto lg:block">
                  {p.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="link">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
