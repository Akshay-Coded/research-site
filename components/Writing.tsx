import Link from "next/link";
import katex from "katex";
import { getSite } from "@/lib/site";
import { formatDate } from "@/lib/notes";

// The latest note, read like the first page of a notebook entry, then the
// earlier ones as a plain list.
export default async function Writing() {
  const { notes } = await getSite();
  if (!notes.length) return null;
  const [latest, ...earlier] = notes;
  return (
    <section id="writing" aria-labelledby="writing-title" className="page-width">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 py-24 lg:py-32">
        <div className="col-span-12 lg:col-span-3">
          <h2 id="writing-title" className="font-serif text-[1.75rem] leading-tight">
            Writing
          </h2>
          <p className="mt-2 text-[0.9375rem] text-graphite">Notes from the work, as I go.</p>
        </div>

        <article className="col-span-12 lg:col-span-8 lg:col-start-5">
          <time dateTime={latest.date} className="mono-meta">
            {formatDate(latest.date)}
          </time>
          <h3 className="display mt-4 max-w-[18ch] text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.02]">
            <Link href={`/notes/${latest.slug}`} className="hover:text-oxblood">
              {latest.title}
            </Link>
          </h3>
          <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            <div>
              <p className="leading-[1.7]">{latest.summary}</p>
              <Link href={`/notes/${latest.slug}`} className="link mt-6 inline-block text-[0.9375rem]">
                Read the note
              </Link>
            </div>
            {/* The note's key equation, set in the margin. */}
            {latest.pull && (
              <aside aria-label="Key equation from the note">
                <div
                  className="overflow-x-auto border-l border-rule pl-6 text-[0.85rem] text-ink [scrollbar-width:thin]"
                  dangerouslySetInnerHTML={{ __html: katex.renderToString(latest.pull, { displayMode: true, throwOnError: false }) }}
                />
                {latest.pullCaption && <p className="mono-meta mt-3 pl-6">{latest.pullCaption}</p>}
              </aside>
            )}
          </div>

          {earlier.length > 0 && (
            <div className="mt-20">
              <h4 className="text-[0.9375rem] text-graphite">Earlier notes</h4>
              <ul className="mt-3 border-t border-rule">
                {earlier.map((n) => (
                  <li key={n.slug} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-rule py-4">
                    <Link href={`/notes/${n.slug}`} className="font-serif text-[1.25rem] hover:text-oxblood">
                      {n.title}
                    </Link>
                    <time dateTime={n.date} className="mono-meta">
                      {formatDate(n.date)}
                    </time>
                  </li>
                ))}
              </ul>
              <Link href="/notes" className="link mt-8 inline-block text-[0.9375rem]">
                All writing
              </Link>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
