import Link from "next/link";
import { getSite } from "@/lib/site";

const cols = "lg:grid-cols-[4.5rem_minmax(0,1fr)_10rem_15rem_7rem]";

// The rest of the work as an index: one row per project, read across.
export default async function WorkIndex() {
  const { projects } = await getSite();
  return (
    <section aria-label="More projects" className="mx-auto max-w-[1320px] px-5 sm:px-10">
      <div className="pb-16 lg:pb-24">
        <div className={`mono-meta hidden gap-x-6 border-b border-ink pb-2 lg:grid ${cols}`} aria-hidden="true">
          <span>No.</span>
          <span>Project</span>
          <span>Type</span>
          <span>Result</span>
          <span>Links</span>
        </div>
        <ul>
          {projects.map((p) => (
            <li key={p.id} data-reveal className={`row-hover grid grid-cols-[4.5rem_1fr] gap-x-6 gap-y-2 border-b border-rule py-6 transition-colors duration-300 hover:bg-plate/60 ${cols}`}>
              <p className="mono-meta pt-[6px] text-ink">
                {p.id}
                <span className="block text-graphite">{p.year}</span>
              </p>
              <div>
                <h3 className="font-serif text-[1.5rem] leading-tight">
                  <Link href={`/work/${p.slug}`} className="row-title inline-block">
                    {p.title} <span className="row-arrow text-[1.1rem]">→</span>
                  </Link>
                </h3>
                <p className="mt-1 max-w-[34rem] text-[0.9875rem] leading-[1.6]">{p.summary}</p>
                <p className="mono-meta mt-2">{p.stack}</p>
              </div>
              <p className="mono-meta col-start-2 pt-[6px] text-ink lg:col-start-auto">{p.kind}</p>
              <p className="col-start-2 pt-[3px] font-serif text-[1.15rem] leading-snug lg:col-start-auto">{p.result}</p>
              <ul className="col-start-2 flex gap-x-5 pt-[4px] text-[0.9375rem] lg:col-start-auto lg:block">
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
        <Link href="/work" className="link mt-6 inline-block text-[0.9375rem]">
          All projects
        </Link>
      </div>
    </section>
  );
}
