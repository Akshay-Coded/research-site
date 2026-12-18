import LossLandscape from "./LossLandscape";
import { getSite } from "@/lib/site";

const CAPTION =
  "A loss surface over two parameters, drawn from code. Gradient descent from every start settles into a flat or a sharp minimum.";

export default async function Hero() {
  const { person, spec } = await getSite();
  // Stack is listed in full further down; here only what someone scans first.
  const facts = spec.filter((row) => row.key !== "Stack");
  return (
    <section className="relative overflow-hidden" aria-labelledby="name">
      {/* On wide screens the figure fills the right of the hero and runs off
          the edge, fading out at the bottom so it never ends on a hard line. */}
      <figure className="pointer-events-none absolute -top-8 right-[-4vw] hidden w-[min(54vw,940px)] lg:block">
        <div className="parallax feather-b">
          <LossLandscape className="w-full" />
        </div>
      </figure>

      <div className="relative page-width pb-24 pt-16 lg:pb-32 lg:pt-24">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-6">
            <h1 id="name" className="enter display text-[clamp(3.25rem,9vw,7.25rem)] leading-[0.95]">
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

          <p
            style={{ ["--delay" as string]: "160ms" }}
            className="enter mono-meta col-span-4 col-start-9 hidden self-end lg:block"
          >
            <span className="text-oxblood">Fig. 1</span> {CAPTION}
          </p>
        </div>
      </div>

      {/* On small screens the figure follows the text, cropped on the right. */}
      <figure className="pb-16 lg:hidden" aria-hidden="true">
        <div className="feather-b -mr-[30%] h-[320px] overflow-hidden">
          <LossLandscape decorative className="-mt-[16%] w-full" />
        </div>
        <figcaption className="page-width mono-meta mt-3">
          <span className="text-oxblood">Fig. 1</span> {CAPTION}
        </figcaption>
      </figure>
    </section>
  );
}
