import type { Metadata } from "next";
import FieldPlate from "@/components/FieldPlate";
import LearningLog from "@/components/LearningLog";
import { PageHeader, PageShell } from "@/components/PageHeader";
import ReadingList from "@/components/ReadingList";
import { Authors } from "@/components/Research";
import { getSite } from "@/lib/site";

const intro =
  "I am early in my research career. This page covers the fields I work in through my own projects, what draws me to each, the papers that shaped them, and what I have published so far.";

export const metadata: Metadata = { title: "Research", description: intro, alternates: { canonical: "/research" } };

export default async function ResearchPage() {
  const { interests, publications, readingList } = await getSite();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Interests and reading"
        title="Research"
        intro={intro}
        aside={
          <p>
            {publications.length} papers published, {readingList.length} on the reading list, {interests.length} fields
            I keep coming back to.
          </p>
        }
      />

      {/* Published work first: it is what most visitors came for. */}
      {publications.length > 0 && (
        <section aria-labelledby="pubs-title" className="page-width">
          <div className="grid grid-cols-12 gap-x-6 border-t border-rule py-14 lg:py-20">
            <div className="col-span-12 lg:col-span-3">
              <h2 id="pubs-title" className="font-serif text-[1.75rem] leading-tight">
                Publications
              </h2>
            </div>
            <ol className="col-span-12 mt-8 border-t border-rule lg:col-span-9 lg:mt-0">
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

      {/* The fields as a ruled list, each with its small plate, rather than
          three matching cards. */}
      <section aria-labelledby="fields-title" className="page-width">
        <div className="grid grid-cols-12 gap-x-6 border-t border-rule py-14 lg:py-20">
          <div className="col-span-12 lg:col-span-3">
            <h2 id="fields-title" className="font-serif text-[1.75rem] leading-tight">
              Fields
            </h2>
          </div>
          <ul className="col-span-12 mt-8 border-t border-rule lg:col-span-9 lg:mt-0">
            {interests.map((it, i) => (
              <li
                key={it.key}
                data-reveal
                style={{ ["--i" as string]: i }}
                className="grid grid-cols-[5rem_1fr] gap-x-6 border-b border-rule py-6 sm:grid-cols-[6rem_1fr]"
              >
                <FieldPlate field={it.key} className="w-20 sm:w-24" />
                <div>
                  <h3 className="font-serif text-[1.4rem] leading-tight">{it.name}</h3>
                  <p className="mt-2 max-w-[38rem] leading-[1.65]">{it.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="reading-title" className="page-width">
        <div className="grid grid-cols-12 gap-x-6 border-t border-rule py-14 lg:py-20">
          <div className="col-span-12 lg:col-span-3">
            <h2 id="reading-title" className="font-serif text-[1.75rem] leading-tight">
              Reading list
            </h2>
            <p className="mt-3 max-w-[17rem] text-[0.9375rem] leading-[1.6] text-graphite">
              Papers that got me started, with a line on why each one mattered to me.
            </p>
            <LearningLog />
          </div>
          <div className="col-span-12 mt-8 border-t border-rule lg:col-span-9 lg:mt-0">
            <ReadingList />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
