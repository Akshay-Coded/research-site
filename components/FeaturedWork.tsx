import Link from "next/link";
import GrayScottFigure from "./GrayScottFigure";
import PipelineFigure from "./PipelineFigure";
import { getSite, splitTitle } from "@/lib/site";

// The featured project takes Fig. 1 and Fig. 2 when it has figures.
const FIG = 1;

export default async function FeaturedWork() {
  const { featured: f } = await getSite();
  if (!f) return null;
  const hasFigures = f.figure === "gray-scott";
  const [name, subtitle] = splitTitle(f.title);
  return (
    <section id="work" aria-labelledby="featured-title" className="page-width">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 border-t border-rule py-24 lg:py-32">
        <div data-reveal className="col-span-12 lg:col-span-3">
          <h2 className="font-serif text-[1.75rem] leading-tight">Selected work</h2>
          <p className="mt-2 text-[0.9375rem] text-graphite">
            {f.kind}, {f.started}. {f.status}.
          </p>
        </div>

        <div data-reveal style={{ ["--i" as string]: 1 }} className="col-span-12 lg:col-span-5">
          <h3 id="featured-title">
            <span className="display block text-[clamp(2.5rem,4.6vw,4rem)] leading-[1]">{name}</span>
            {subtitle && <span className="mt-3 block font-serif text-[1.5rem] leading-tight text-graphite">{subtitle}</span>}
          </h3>
          <p className="mt-8 max-w-[33rem] leading-[1.7]">{f.summary}</p>

          <dl className="mt-10 grid max-w-[33rem] grid-cols-2 gap-x-8 border-t border-rule pt-6">
            {f.highlights.map((r) => (
              <div key={r.label}>
                <dt className="sr-only">{r.label}</dt>
                <dd className="display text-[2.25rem] leading-none">{r.value}</dd>
                <dd className="mt-2 text-[0.875rem] leading-snug text-graphite">{r.label}</dd>
              </div>
            ))}
          </dl>

          <p className="mono-meta mt-8">{f.stack}</p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem]">
            {f.links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {hasFigures && (
          <div data-reveal style={{ ["--i" as string]: 2 }} className="col-span-12 sm:col-span-8 lg:col-span-4">
            <figure>
              <div className="plate border border-rule p-4">
                <GrayScottFigure label={`Figure ${FIG}. ${f.figureCaption}`} />
              </div>
              <figcaption className="mono-meta mt-3 max-w-[26rem]">
                Fig. {FIG}. {f.figureCaption}
              </figcaption>
            </figure>
            <PipelineFigure number={FIG + 1} />
          </div>
        )}
      </div>
    </section>
  );
}
