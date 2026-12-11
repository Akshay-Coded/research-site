import { Glyph } from "./Glyph";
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
          {i < parts.length - 1 && <span className="underline decoration-1 underline-offset-[0.25em]">{me}</span>}
        </span>
      ))}
    </>
  );
}

export default async function Research() {
  const { interests, publications } = await getSite();
  return (
    <section id="research" aria-labelledby="research-title" className="mx-auto max-w-[1320px] px-5 sm:px-10">
      <div className="grid grid-cols-12 gap-x-6 border-t border-rule py-16 lg:py-24">
        <div className="col-span-12 lg:col-span-3">
          <h2 id="research-title" className="font-serif text-[1.75rem] leading-tight">
            Research
          </h2>
          <p className="mt-3 max-w-[17rem] text-[0.9375rem] leading-[1.6] text-graphite">
            The fields I work in, what I am learning, what I have published, and the papers that got me started.
          </p>
          <div className="hidden lg:block">
            <LearningLog />
          </div>
        </div>

        <div className="col-span-12 mt-8 lg:col-span-9 lg:mt-0">
          <ul className="grid gap-y-6 md:grid-cols-3 md:gap-x-8">
            {interests.map((it) => (
              <li key={it.key} data-reveal className="glyph-card border-t border-ink pt-4">
                <Glyph kind={it.key} />
                <h3 className="mt-3 font-serif text-[1.3rem] leading-tight">{it.name}</h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.6]">{it.text}</p>
              </li>
            ))}
          </ul>

          {publications.length > 0 && (
          <>
          <h3 className="mono-meta mt-16 border-b border-ink pb-2">Publications and preprints</h3>
          <ol>
            {publications.map((p) => (
              <li
                key={p.title}
                data-reveal
                className="grid grid-cols-[3.5rem_1fr] gap-x-6 border-b border-rule py-5 md:grid-cols-[3.5rem_minmax(0,1fr)_8rem]"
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
          </>
          )}

          <h3 className="mono-meta mt-16 border-b border-ink pb-2">Reading that got me started</h3>
          <ReadingList />
          <div className="lg:hidden">
            <LearningLog />
          </div>
        </div>
      </div>
    </section>
  );
}
