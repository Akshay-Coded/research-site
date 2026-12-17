import LossLandscape from "./LossLandscape";
import TrainingLog from "./TrainingLog";
import { getSite } from "@/lib/site";

export default async function Hero() {
  const { person, spec } = await getSite();
  // Size the name so its longest part fits the column, however long it is.
  const longest = Math.max(6, person.firstName.length, person.lastName.length);
  return (
    <section className="relative overflow-hidden" aria-labelledby="name">
      {/* Fig. 1 scales with the window and bleeds off the right edge. It is placed
          from the left, so both minima stay just clear of the text at any width. */}
      <LossLandscape className="pointer-events-none absolute -top-10 left-[61%] hidden w-[max(42vw,min(58vw,1200px))] [mask-image:linear-gradient(to_bottom,#000_80%,transparent)] lg:block" />

      <div className="relative page-width pb-20 pt-14 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-8">
            <h1
              id="name"
              style={{ ["--n" as string]: longest }}
              className="enter display text-[clamp(2.6rem,min(21vw,calc(128vw/var(--n))),11.5rem)] uppercase leading-[0.84] lg:text-[clamp(4rem,min(14vw,calc(84vw/var(--n)),calc(1430px/var(--n))),11.5rem)]"
            >
              <span data-glitch={person.firstName} className="block pl-[8.5%]">{person.firstName}</span>
              <span data-glitch={person.lastName} className="-ml-[0.045em] block">{person.lastName}</span>
            </h1>
            <p style={{ ["--delay" as string]: "50ms" }} className="enter display mt-6 text-balance text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight lg:pl-[12.4%]">
              {person.role}
            </p>
          </div>

          <div style={{ ["--delay" as string]: "90ms" }} className="enter col-span-12 mt-10 sm:col-span-9 lg:col-span-5 lg:col-start-2 lg:mt-16">
            <p className="max-w-[34rem] text-[1.0625rem] leading-[1.7]">{person.statement}</p>
            <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[0.9375rem]">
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
            <TrainingLog className="mt-14 hidden max-w-[24rem] sm:block" />
          </div>

          {/* At-a-glance panel: what a recruiter or collaborator scans for first. */}
          <div style={{ ["--delay" as string]: "120ms" }} className="enter col-span-12 mt-12 sm:col-span-9 lg:col-span-4 lg:col-start-7 lg:mt-16">
            <div className="relative border border-ink bg-paper">
              <span className="tag mono-caps absolute -top-px left-5 -translate-y-full bg-oxblood-fill px-3 pt-[3px] text-on-fill">
                At a glance
              </span>
              <dl className="divide-y divide-rule">
                {spec.map((row) => (
                  <div key={row.key} className="grid grid-cols-[6.5rem_1fr] gap-4 px-5 py-3">
                    <dt className="mono-meta pt-[2px]">{row.key}</dt>
                    <dd className="text-[0.9375rem] leading-snug">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mono-meta hidden bg-paper pt-4 shadow-[0_0_14px_10px_var(--color-paper)] lg:block">
              <span className="text-oxblood">Fig. 1</span>, right. A loss surface over two parameters: gradient descent
              from every start settles into a flat or a sharp minimum.
            </p>
          </div>
        </div>

        {/* On small screens the figure follows the text, cropped on the right. */}
        <div className="-mr-[30%] mt-12 h-[300px] overflow-hidden lg:hidden" aria-hidden="true">
          <LossLandscape decorative className="-mt-[18%] w-full" />
        </div>
        <p className="mono-meta mt-3 lg:hidden">
          <span className="text-oxblood">Fig. 1</span> A loss surface over two parameters. Gradient descent from every
          start settles into a flat or a sharp minimum.
        </p>
      </div>
    </section>
  );
}
