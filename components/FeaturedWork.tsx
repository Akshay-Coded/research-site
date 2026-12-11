import Link from "next/link";
import CountUp from "./CountUp";
import GrayScottFigure from "./GrayScottFigure";
import PipelineFigure from "./PipelineFigure";
import { getSite, splitTitle } from "@/lib/site";

// The featured project takes Fig. 2 and Fig. 3 when it has figures.
const FIG = 2;

export default async function FeaturedWork() {
  const { featured: f } = await getSite();
  if (!f) return null;
  const hasFigures = f.figure === "gray-scott";
  const [name, subtitle] = splitTitle(f.title);
  return (
    <section id="work" aria-labelledby="featured-title" className="mx-auto max-w-[1320px] px-5 sm:px-10">
      <div className="grid grid-cols-12 gap-x-6 gap-y-10 border-t border-rule py-16 lg:py-24">
        <h2 className="col-span-12 font-serif text-[1.75rem] leading-tight">Selected work</h2>

        {hasFigures ? (
          <div data-reveal className="col-span-12 sm:col-span-8 lg:col-span-4 lg:col-start-2">
            <figure>
              <div className="relative border border-ink">
                <span className="mono-caps absolute -top-px left-5 -translate-y-full bg-ink px-3 pt-[3px] text-paper">
                  Featured work
                </span>
                <div className="plate p-4">
                  <GrayScottFigure label={`Figure ${FIG}. ${f.figureCaption}`} />
                </div>
              </div>
              <figcaption className="mono-meta mt-3 max-w-[26rem]">
                <span className="text-oxblood">Fig. {FIG}</span> {f.figureCaption}
              </figcaption>
            </figure>
            <PipelineFigure number={FIG + 1} />
          </div>
        ) : (
          <p data-reveal className="mono-caps col-span-12 self-start lg:col-span-4 lg:col-start-2">
            Featured work
          </p>
        )}

        <div data-reveal style={{ ["--d" as string]: 2 }} className="col-span-12 lg:col-span-5 lg:pl-4">
          <h3 id="featured-title">
            <span className="display block text-[clamp(2.3rem,4.4vw,3.7rem)] uppercase leading-[0.95]">{name}</span>
            {subtitle && <span className="mt-3 block font-serif text-[1.5rem] leading-tight">{subtitle}</span>}
          </h3>
          <p className="mt-6 max-w-[33rem] leading-[1.7]">{f.summary}</p>

          <dl className="mt-8 grid max-w-[33rem] grid-cols-2 gap-x-8 border-t border-ink pt-4">
            {f.highlights.map((r) => (
              <div key={r.label}>
                <dt className="sr-only">{r.label}</dt>
                <dd className="display text-[2.1rem] leading-none">
                  <CountUp value={r.value} />
                </dd>
                <dd className="mono-meta mt-2">{r.label}</dd>
              </div>
            ))}
          </dl>

          <p className="mono-meta mt-6">Built with {f.stack}</p>
          <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[0.9375rem]">
            {f.links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <dl data-reveal style={{ ["--d" as string]: 3 }} className="col-span-12 flex flex-wrap items-baseline gap-x-6 lg:col-span-2 lg:block lg:text-right">
          <dt className="sr-only">Project</dt>
          <dd className="display text-[2.6rem] leading-none">{f.id}</dd>
          <dt className="sr-only">Type</dt>
          <dd className="mono-meta lg:mt-4">{f.kind}</dd>
          <dt className="sr-only">Started</dt>
          <dd className="mono-meta">{f.started}</dd>
          <dt className="sr-only">Status</dt>
          <dd className="mono-meta">{f.status}</dd>
        </dl>
      </div>
    </section>
  );
}
