import Image from "next/image";
import { getSite } from "@/lib/site";
import { plates } from "@/lib/credits";

const plate = plates.nerveCells;

function Plate({ className = "" }: { className?: string }) {
  return (
    <div className={`duotone duotone-flip ${className}`}>
      {/* Taller than its frame, so the parallax never shows an edge. */}
      <div className="parallax absolute inset-x-0 -top-10 h-[calc(100%+40px)]">
        <Image
          src={plate.src}
          alt={plate.alt}
          fill
          preload
          sizes="(min-width: 64rem) 42vw, 100vw"
          className="object-cover object-left-top"
        />
      </div>
    </div>
  );
}

export default async function Hero() {
  const { person, spec } = await getSite();
  // Stack is listed in full further down; here only what someone scans first.
  const facts = spec.filter((row) => row.key !== "Stack");
  return (
    <section className="relative" aria-labelledby="name">
      {/* On wide screens the plate fills the right of the hero, off the edge. */}
      <figure className="absolute right-0 top-12 hidden w-[42vw] max-w-[860px] lg:block">
        <Plate className="aspect-[1440/1180] max-h-[74vh]" />
        <figcaption className="mono-meta mt-3 max-w-[30rem] pr-10">{plate.credit}</figcaption>
      </figure>

      <div className="page-width pb-24 pt-16 lg:pb-32 lg:pt-24">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-6">
            <h1
              id="name"
              className="enter display text-[clamp(3.25rem,9vw,7.25rem)] leading-[0.95]"
            >
              {person.firstName}
              <br />
              {person.lastName}
            </h1>
            <p
              style={{ ["--delay" as string]: "50ms" }}
              className="enter mt-8 max-w-[30rem] text-balance font-serif text-[clamp(1.375rem,2vw,1.75rem)] leading-snug"
            >
              {person.role}
            </p>

            <div style={{ ["--delay" as string]: "90ms" }} className="enter">
              <p className="mt-8 max-w-[34rem] leading-[1.7]">{person.statement}</p>

              <dl className="mt-10 max-w-[34rem] border-t border-rule">
                {facts.map((row) => (
                  <div key={row.key} className="grid grid-cols-[6rem_1fr] gap-x-6 border-b border-rule py-3">
                    <dt className="text-[0.9375rem] text-graphite">{row.key}</dt>
                    <dd className="text-[0.9375rem] leading-snug">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem]">
                <li>
                  <a className="link" href={`mailto:${person.email}`}>
                    {person.email}
                  </a>
                </li>
                {person.links.map((l) => (
                  <li key={l.label}>
                    <a className="link" href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* On small screens the plate follows the text, edge to edge. */}
      <figure className="pb-16 lg:hidden">
        <Plate className="aspect-[4/3] w-full" />
        <figcaption className="page-width mono-meta mt-3">{plate.credit}</figcaption>
      </figure>
    </section>
  );
}
