import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GrayScottFigure from "@/components/GrayScottFigure";
import PipelineFigure from "@/components/PipelineFigure";
import { PageShell } from "@/components/PageHeader";
import { getSite, splitTitle } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  const { allProjects } = await getSite();
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { allProjects } = await getSite();
  const p = allProjects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/work/${slug}` } } : {};
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-12 gap-x-6 border-t border-rule py-10">
      <h2 className="mono-meta col-span-12 pb-3 pt-[4px] lg:col-span-2">{label}</h2>
      <div className="col-span-12 lg:col-span-7">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { allProjects } = await getSite();
  const p = allProjects.find((x) => x.slug === slug);
  if (!p) notFound();
  const cs = p.caseStudy;
  const [name, subtitle] = splitTitle(p.title);
  const otherLinks = p.links.filter((l) => l.label !== "Case study");
  const index = allProjects.findIndex((x) => x.slug === p.slug);
  const nextProject = allProjects[(index + 1) % allProjects.length];

  return (
    <PageShell>
      <article className="page-width">
        <header className="grid grid-cols-12 gap-x-6 gap-y-8 pb-14 pt-14 lg:pb-20 lg:pt-20">
          <p className="enter col-span-12 text-[0.9375rem] text-graphite">
            <Link href="/work" className="hover:underline">
              Work
            </Link>{" "}
            , {p.year}
          </p>
          <h1 style={{ ["--delay" as string]: "50ms" }} className="enter col-span-12 lg:col-span-10">
            <span className="display block text-[clamp(2.8rem,7vw,6rem)] leading-[0.95]">{name}</span>
            {subtitle && <span className="mt-4 block font-serif text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight">{subtitle}</span>}
          </h1>
          <p style={{ ["--delay" as string]: "90ms" }} className="enter col-span-12 max-w-[38rem] text-[1.0625rem] leading-[1.7] lg:col-span-6 lg:col-start-3">
            {p.summary}
          </p>
          <dl style={{ ["--delay" as string]: "120ms" }} className="enter col-span-12 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-rule pt-4 sm:grid-cols-4 lg:col-span-10 lg:col-start-3">
            {[
              ["Type", p.kind],
              ["Role", cs.role],
              ["When", cs.duration],
              ["Stack", p.stack],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.875rem] text-graphite">{k}</dt>
                <dd className="mt-1 text-[0.9375rem] leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        {p.figure === "gray-scott" && (
          <div data-reveal className="grid grid-cols-12 gap-x-6 pb-14">
            <figure className="col-span-12 sm:col-span-9 lg:col-span-6 lg:col-start-3">
              <div className="plate border border-ink p-4">
                <GrayScottFigure label={`Figure 2. ${p.figureCaption}`} />
              </div>
              <figcaption className="mono-meta mt-3 max-w-[30rem]">
                <span className="text-oxblood">Fig. 2</span> {p.figureCaption}
              </figcaption>
            </figure>
            <div className="col-span-12 sm:col-span-9 lg:col-span-6 lg:col-start-3">
              <PipelineFigure number={3} />
            </div>
          </div>
        )}

        <Section label="The problem">
          <p className="leading-[1.7]">{cs.problem}</p>
        </Section>

        <Section label="Approach">
          <ol className="space-y-4">
            {cs.approach.map((step, i) => (
              <li key={i} className="grid grid-cols-[2rem_1fr] leading-[1.7]">
                <span className="mono-meta pt-[5px] text-oxblood">{String(i + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section label="Outcome">
          {p.highlights.length > 0 ? (
            <dl className="mb-6 grid max-w-[33rem] grid-cols-2 gap-x-8">
              {p.highlights.map((r) => (
                <div key={r.label}>
                  <dt className="sr-only">{r.label}</dt>
                  <dd className="display text-[2.1rem] leading-none">{r.value}</dd>
                  <dd className="mono-meta mt-2">{r.label}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="display mb-4 text-[1.8rem] leading-tight">{p.result}</p>
          )}
          <p className="leading-[1.7]">{cs.outcome}</p>
        </Section>

        {cs.learned && (
          <Section label="What I learned">
            <p className="leading-[1.7]">{cs.learned}</p>
          </Section>
        )}

        {cs.next && (
          <Section label="What’s next">
            <p className="leading-[1.7]">{cs.next}</p>
          </Section>
        )}

        {otherLinks.length > 0 && (
        <Section label="Links">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[0.9375rem]">
            {otherLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
        )}

        <nav aria-label="Next project" className="border-t border-ink py-10 pb-16 lg:pb-24">
          <p className="mono-meta">Next project</p>
          <Link href={`/work/${nextProject.slug}`} className="display mt-2 inline-block text-[2rem] hover:text-oxblood">
            {nextProject.title} →
          </Link>
        </nav>
      </article>
    </PageShell>
  );
}
