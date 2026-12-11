import Link from "next/link";
import katex from "katex";
import { getSite } from "@/lib/site";
import { formatDate } from "@/lib/notes";

// The site's table of contents, set as tall spines beside the latest note.
function Spine({ label, detail, href, accent = false }: { label: string; detail: string; href: string; accent?: boolean }) {
  const tone = accent
    ? "bg-oxblood text-paper hover:bg-[#6a231c]"
    : "text-ink hover:bg-plate";
  return (
    <li className="border-t border-rule lg:border-l lg:border-t-0">
      <Link
        href={href}
        className={`flex h-full items-baseline justify-between gap-6 px-5 py-4 transition-colors lg:w-[84px] lg:flex-col lg:items-center lg:px-0 lg:py-7 ${tone}`}
      >
        <span className="mono-caps lg:vertical">{label}</span>
        <span className={`text-[0.8125rem] lg:vertical ${accent ? "text-paper/80" : "text-graphite"}`}>{detail}</span>
      </Link>
    </li>
  );
}

export default async function Contents() {
  const { contents, cv, notes } = await getSite();
  if (!notes.length) return null;
  const [latest, ...earlier] = notes;
  return (
    <section id="contents" aria-labelledby="latest-title" className="mx-auto max-w-[1320px] px-5 sm:px-10">
      <div className="border-t border-rule lg:flex lg:min-h-[620px]">
        <article className="flex flex-1 flex-col py-14 lg:py-16 lg:pr-12">
          <p className="text-[0.9375rem] text-graphite">
            Latest writing, <time dateTime={latest.date}>{formatDate(latest.date)}</time>
          </p>
          <h2
            id="latest-title"
            className="display mt-5 max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98]"
          >
            <Link href={`/notes/${latest.slug}`} className="hover:text-oxblood">
              {latest.title}
            </Link>
          </h2>
          <div className="mt-10 lg:grid lg:grid-cols-[46%_1fr]">
            {/* Margin note: the note's key equation, set on a figure plate. */}
            {latest.pull ? (
              <aside data-reveal className="mb-8 lg:mb-0 lg:pr-10" aria-label="Key equation from the note">
                <div className="plate relative border border-ink px-4 pb-4 pt-6">
                  <span className="mono-caps absolute -top-px left-4 -translate-y-full bg-ink px-3 pt-[3px] text-paper">
                    From the note
                  </span>
                  <div
                    className="overflow-x-auto text-[0.85rem] text-ink [scrollbar-width:thin]"
                    dangerouslySetInnerHTML={{ __html: katex.renderToString(latest.pull, { displayMode: true, throwOnError: false }) }}
                  />
                </div>
                {latest.pullCaption && <p className="mono-meta mt-3">{eqCaption(latest.pullCaption)}</p>}
              </aside>
            ) : (
              <span />
            )}
            <div data-reveal style={{ ["--d" as string]: 2 }} className="lg:max-w-[23rem]">
              <p className="leading-[1.7]">{latest.summary}</p>
              <Link href={`/notes/${latest.slug}`} className="link mt-5 inline-block text-[0.9375rem]">
                Read the note
              </Link>
            </div>
          </div>

          <div className="mt-auto pt-14">
            <h3 className="text-[0.9375rem] text-graphite">Earlier notes</h3>
            <ul className="mt-3">
              {earlier.map((n) => (
                <li key={n.slug} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-rule py-3">
                  <Link href={`/notes/${n.slug}`} className="font-serif text-[1.2rem] hover:text-oxblood">
                    {n.title}
                  </Link>
                  <time dateTime={n.date} className="mono-meta">
                    {formatDate(n.date)}
                  </time>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <nav aria-label="Contents">
          <ul className="flex h-full flex-col lg:flex-row">
            {contents.map((c) => (
              <Spine key={c.href} {...c} />
            ))}
            <Spine {...cv} accent />
          </ul>
        </nav>
      </div>
    </section>
  );
}

// "Eq. 1 Some caption" → the label set in oxblood, the rest in graphite.
function eqCaption(text: string) {
  const m = text.match(/^((?:Eq|Fig)\. \d+)\s+(.*)$/);
  if (!m) return text;
  return (
    <>
      <span className="text-oxblood">{m[1]}</span> {m[2]}
    </>
  );
}
