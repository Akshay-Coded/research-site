import Link from "next/link";
import type { Site } from "@/lib/site";

const cols = "lg:grid-cols-[6rem_minmax(0,1fr)_16rem_7rem]";
type Project = Site["allProjects"][number];

function Links({ p }: { p: Project }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
      {p.links.map((l) => (
        <li key={l.label}>
          <Link href={l.href} className="link">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Projects as an index, one row per project read across: year, what it is,
// what came of it, where to read more. Used on the home page (inside the
// "More projects" bar) and on /work.
export default function ProjectRows({
  projects,
  as: Heading = "h3",
  continues = false,
}: {
  projects: Project[];
  as?: "h2" | "h3";
  /** The list carries on from one above it: no top rule, no reveal. */
  continues?: boolean;
}) {
  return (
    <ul className={continues ? "" : "border-t border-rule"}>
      {projects.map((p, i) => (
        <li key={p.id} data-reveal={continues ? undefined : true} style={{ ["--i" as string]: i % 3 }} className={`row-hover grid grid-cols-[4.5rem_1fr] gap-x-6 gap-y-3 border-b border-rule py-8 ${cols}`}>
          <p className="mono-meta pt-[7px]">{p.year}</p>
          <div>
            <Heading className="font-serif text-[1.5rem] leading-tight">
              <Link href={`/work/${p.slug}`} className="row-title inline-block">
                {p.title} <span className="row-arrow text-[1.1rem]" aria-hidden="true">→</span>
              </Link>
            </Heading>
            <p className="mt-2 max-w-[34rem] leading-[1.65]">{p.summary}</p>
            <p className="mono-meta mt-3">{p.stack}</p>
          </div>
          <div className="col-start-2 lg:col-start-auto lg:pt-[3px]">
            <p className="text-[0.875rem] text-graphite">{p.kind}</p>
            <p className="mt-1 font-serif text-[1.15rem] leading-snug">{p.result}</p>
          </div>
          <div className="col-start-2 lg:col-start-auto lg:pt-[5px] [&_ul]:lg:block">
            <Links p={p} />
          </div>
        </li>
      ))}
    </ul>
  );
}
