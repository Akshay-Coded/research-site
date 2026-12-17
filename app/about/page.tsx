import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, PageShell } from "@/components/PageHeader";
import Portrait from "@/components/Portrait";
import { firstSentence, getSite, publicFileExists } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { about } = await getSite();
  return { title: "About", description: firstSentence(about.intro), alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const { about, person, spec } = await getSite();
  return (
    <PageShell>
      <PageHeader eyebrow="Background and contact" title="About" intro={about.intro} />

      <section aria-label="Background" className="page-width">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 border-t border-rule py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-6 lg:col-start-2">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="mb-6 text-[1.0625rem] leading-[1.75]">
                {p}
              </p>
            ))}
            <p className="flex flex-wrap gap-x-7 gap-y-2 text-[0.9375rem]">
              <Link href="/timeline" className="link">
                See the timeline
              </Link>
              <Link href="/cv" className="link">
                Read the full CV
              </Link>
            </p>
          </div>

          <div className="col-span-12 sm:col-span-9 lg:col-span-4 lg:col-start-9">
            <div className="mb-14 max-w-[22rem]">
              <Portrait
                src={publicFileExists(about.photo.src) ? about.photo.src : null}
                alt={about.photo.alt}
                caption={`${person.firstName} ${person.lastName}, ${person.city}`}
              />
            </div>
            <div className="relative border border-ink">
              <span className="tag mono-caps absolute -top-px left-5 -translate-y-full bg-ink px-3 pt-[3px] text-paper">
                At a glance
              </span>
              <dl className="divide-y divide-rule">
                {spec.map((row) => (
                  <div key={row.key} className="grid grid-cols-[6.5rem_1fr] gap-4 px-5 py-3">
                    <dt className="mono-meta pt-[2px]">{row.key}</dt>
                    <dd className="text-[0.9375rem] leading-snug">{row.value}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 px-5 py-3">
                  <dt className="mono-meta pt-[2px]">Based in</dt>
                  <dd className="text-[0.9375rem] leading-snug">{person.location}</dd>
                </div>
              </dl>
            </div>

            <h2 className="mono-meta mt-12 border-b border-ink pb-2">Now</h2>
            <ul>
              {about.now.map((item) => (
                <li key={item} className="border-b border-rule py-3 text-[0.9375rem] leading-snug">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-title" className="page-width">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 border-t border-ink py-16 lg:py-24">
          <h2 id="contact-title" className="display col-span-12 text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.02] lg:col-span-6">
            Get in touch
          </h2>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <a href={`mailto:${person.email}`} className="link font-serif text-[1.6rem]">
              {person.email}
            </a>
            <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[0.9375rem]">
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
      </section>
    </PageShell>
  );
}
