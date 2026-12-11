import type { Metadata } from "next";
import { Glyph } from "@/components/Glyph";
import LearningLog from "@/components/LearningLog";
import { PageHeader, PageShell } from "@/components/PageHeader";
import ReadingList from "@/components/ReadingList";
import { Authors } from "@/components/Research";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "Research" };

export default async function ResearchPage() {
  const { interests, publications } = await getSite();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Interests and reading"
        title="Research"
        intro="I am early in my research career. This page covers the fields I work in through my own projects, what draws me to each, the papers that shaped them, and what I have published so far."
      />

      <section aria-label="Fields I am exploring" className="mx-auto max-w-[1320px] px-5 sm:px-10">
        <ul className="grid gap-y-10 pb-16 md:grid-cols-3 md:gap-x-8 lg:pb-24">
          {interests.map((it) => (
            <li key={it.key} data-reveal className="glyph-card border-t border-ink pt-5">
              <Glyph kind={it.key} />
              <h2 className="mt-4 font-serif text-[1.6rem] leading-tight">{it.name}</h2>
              <p className="mt-3 leading-[1.65]">{it.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="reading-title" className="mx-auto max-w-[1320px] px-5 sm:px-10">
        <div className="grid grid-cols-12 gap-x-6 border-t border-rule py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-3">
            <h2 id="reading-title" className="font-serif text-[1.75rem] leading-tight">
              Reading list
            </h2>
            <p className="mt-3 max-w-[17rem] text-[0.9375rem] leading-[1.6] text-graphite">
              Papers that got me started, with a line on why each one mattered to me.
            </p>
            <LearningLog />
          </div>
          <div className="col-span-12 mt-8 border-t border-ink lg:col-span-9 lg:mt-0">
            <ReadingList />
          </div>
        </div>
      </section>

      {publications.length > 0 && (
        <section aria-labelledby="pubs-title" className="mx-auto max-w-[1320px] px-5 sm:px-10">
          <div className="grid grid-cols-12 gap-x-6 border-t border-rule py-16 lg:py-24">
            <div className="col-span-12 lg:col-span-3">
              <h2 id="pubs-title" className="font-serif text-[1.75rem] leading-tight">
                Publications
              </h2>
            </div>
            <ol className="col-span-12 mt-8 border-t border-ink lg:col-span-9 lg:mt-0">
              {publications.map((p) => (
                <li key={p.title} className="grid grid-cols-[3.5rem_1fr] gap-x-6 border-b border-rule py-5">
                  <span className="mono-meta pt-[5px]">{p.year}</span>
                  <div>
                    <p className="font-serif text-[1.25rem] leading-snug">{p.title}</p>
                    <p className="mt-1 text-[0.875rem] text-graphite">
                      <Authors text={p.authors} />. <i>{p.venue}</i>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </PageShell>
  );
}
