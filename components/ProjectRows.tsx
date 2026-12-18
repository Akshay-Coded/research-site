import Link from "next/link";
import { DisclosureIcon } from "./Disclosure";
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

// One project that opens in place: the closed row reads across as year,
// title, kind and result; opening it adds the summary, stack and links.
function CollapsibleRow({ p, i, Heading }: { p: Project; i: number; Heading: "h2" | "h3" }) {
  return (
    <li data-reveal style={{ ["--i" as string]: i % 3 }} className="border-b border-rule">
      <details className="disclose">
        <summary
          className={`disclose-summary grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-x-6 gap-y-2 py-6 lg:grid-cols-[6rem_minmax(0,1fr)_16rem_7rem]`}
        >
          <span className="mono-meta">{p.year}</span>
          <Heading className="row-title font-serif text-[1.5rem] leading-tight transition-colors duration-200">{p.title}</Heading>
          <span className="col-start-2 row-start-2 lg:col-start-auto lg:row-start-auto">
            <span className="block text-[0.875rem] text-graphite">{p.kind}</span>
            <span className="mt-1 block font-serif text-[1.1rem] leading-snug">{p.result}</span>
          </span>
          <span className="col-start-3 row-start-1 self-center justify-self-end lg:col-start-auto lg:row-start-auto">
            <DisclosureIcon />
          </span>
        </summary>
        <div className="grid grid-cols-[4.5rem_1fr] gap-x-6 pb-8 lg:grid-cols-[6rem_minmax(0,1fr)_23rem]">
          <div className="col-start-2">
            <p className="max-w-[36rem] leading-[1.65]">{p.summary}</p>
            <p className="mono-meta mt-3">{p.stack}</p>
            <div className="mt-4">
              <Links p={p} />
            </div>
          </div>
        </div>
      </details>
    </li>
  );
}

// Projects as an index, one row per project read across: year, what it is,
// what came of it, where to read more. Collapsible on the home page; open on
// /work, where the list is the page.
export default function ProjectRows({
  projects,
  as: Heading = "h3",
  collapsible = false,
}: {
  projects: Project[];
  as?: "h2" | "h3";
  collapsible?: boolean;
}) {
  if (collapsible) {
    return (
      <ul className="border-t border-rule">
        {projects.map((p, i) => (
          <CollapsibleRow key={p.id} p={p} i={i} Heading={Heading} />
        ))}
      </ul>
    );
  }
  return (
    <ul className="border-t border-rule">
      {projects.map((p, i) => (
        <li key={p.id} data-reveal style={{ ["--i" as string]: i % 3 }} className={`row-hover grid grid-cols-[4.5rem_1fr] gap-x-6 gap-y-3 border-b border-rule py-8 ${cols}`}>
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
