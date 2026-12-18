import Disclosure from "./Disclosure";
import FieldPlate from "./FieldPlate";
import LearningLog from "./LearningLog";
import ReadingList from "./ReadingList";
import { getSite } from "@/lib/site";

// Underline the site owner's name in author lists.
export async function Authors({ text }: { text: string }) {
  const { person } = await getSite();
  const me = `${person.firstName[0]}. ${person.lastName}`;
  const parts = text.split(me);
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <span className="text-ink underline decoration-1 underline-offset-[0.25em]">{me}</span>}
        </span>
      ))}
    </>
  );
}

export default async function Research() {
  const { interests, publications, readingList, learning } = await getSite();
  return (
    <section id="research" aria-labelledby="research-title" className="page-width">
      <div className="grid grid-cols-12 gap-x-6 border-t border-rule py-24 lg:py-32">
        <div data-reveal className="col-span-12 lg:col-span-3">
          <h2 id="research-title" className="font-serif text-[1.75rem] leading-tight">
            Research
          </h2>
          <p className="mt-3 max-w-[17rem] text-[0.9375rem] leading-[1.6] text-graphite">
            What I have published, the fields I work in, and what I am reading and learning now.
          </p>
        </div>

        <div className="col-span-12 mt-12 lg:col-span-8 lg:col-start-5 lg:mt-0">
          {/* Published work first: it is what people come here to check. */}
          {publications.length > 0 && (
            <div data-reveal>
              <h3 className="border-b border-rule pb-3 text-[0.9375rem] text-graphite">Publications and preprints</h3>
              <ol>
                {publications.map((p) => (
                  <li
                    key={p.title}
                    className="grid grid-cols-[3.5rem_1fr] gap-x-6 border-b border-rule py-5 md:grid-cols-[3.5rem_minmax(0,1fr)_6rem]"
                  >
                    <span className="mono-meta pt-[5px]">{p.year}</span>
                    <div>
                      <p className="font-serif text-[1.25rem] leading-snug">{p.title}</p>
                      <p className="mt-1 text-[0.875rem] text-graphite">
                        <Authors text={p.authors} />. <i>{p.venue}</i>
                      </p>
                    </div>
                    <ul className="col-start-2 mt-2 flex gap-x-5 text-[0.9375rem] md:col-start-auto md:mt-0 md:block md:pt-[3px] md:text-right">
                      {p.links.map((l) => (
                        <li key={l.label}>
                          <a href={l.href} className="link">
                            {l.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <h3 className="mt-20 text-[0.9375rem] text-graphite">Fields</h3>
          <ul className="mt-6 grid gap-y-12 md:grid-cols-3 md:gap-x-10">
            {interests.map((it, i) => (
              <li key={it.key} data-reveal style={{ ["--i" as string]: i }} className="group">
                <FieldPlate field={it.key} />
                <h4 className="mt-5 font-serif text-[1.375rem] leading-tight">{it.name}</h4>
                <p className="mt-3 max-w-[30rem] leading-[1.65]">{it.text}</p>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-20 border-b border-rule">
            <Disclosure title="Reading that got me started" count={`${readingList.length} papers`}>
              <div className="border-t border-rule">
                <ReadingList />
              </div>
            </Disclosure>
            <Disclosure title="Currently learning" count={`${learning.length} topics`}>
              <div className="pb-6">
                <LearningLog bare />
              </div>
            </Disclosure>
          </div>
        </div>
      </div>
    </section>
  );
}
