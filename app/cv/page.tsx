import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";
import { PageShell } from "@/components/PageHeader";
import { Authors } from "@/components/Research";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description: "One-page CV: experience, projects, publications, awards and skills, with a printable PDF version.",
  alternates: { canonical: "/cv" },
};

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-12 gap-x-6 border-t border-rule py-8 print:break-inside-avoid print:py-4">
      <h2 className="mono-caps col-span-12 pb-3 text-oxblood lg:col-span-3 print:col-span-3">{title}</h2>
      <div className="col-span-12 lg:col-span-9 print:col-span-9">{children}</div>
    </section>
  );
}

export default async function CvPage() {
  const { allProjects, awards, certifications, experience, interests, person, publications, service, toolkit } = await getSite();
  return (
    <PageShell>
      <article className="page-width">
        {/* The oxblood spine runs down the left edge of the CV. */}
        <div className="my-14 border-l-4 border-oxblood pl-6 sm:pl-10 lg:my-20 print:my-0">
          <header className="flex flex-col gap-6 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="enter display text-[clamp(2.8rem,7vw,5.5rem)] uppercase leading-[0.9]">
                {person.firstName} {person.lastName}
              </h1>
              <p style={{ ["--delay" as string]: "50ms" }} className="enter display mt-3 text-[1.5rem] leading-tight">{person.role}</p>
              <p style={{ ["--delay" as string]: "90ms" }} className="enter mono-meta mt-4">
                {person.location} · {person.email}
              </p>
            </div>
            <PrintButton />
          </header>

          <Block title="Profile">
            <p className="max-w-[42rem] leading-[1.7]">{person.statement}</p>
          </Block>

          <Block title="Experience and education">
            <ol>
              {experience.map((e) => (
                <li key={e.role + e.years} className="grid grid-cols-[8rem_1fr] gap-x-6 py-2">
                  <span className="mono-meta pt-[4px]">{e.years}</span>
                  <p>
                    <span className="font-serif text-[1.15rem]">{e.role}</span>
                    <span className="text-graphite">, {e.org}</span>
                  </p>
                </li>
              ))}
            </ol>
          </Block>

          <Block title="Selected projects">
            <ul className="space-y-4">
              {allProjects.map((p) => (
                <li key={p.slug}>
                  <p>
                    <span className="font-serif text-[1.15rem]">{p.title}</span>
                    <span className="mono-meta ml-3">
                      {p.year} · {p.kind}
                    </span>
                  </p>
                  <p className="text-[0.9375rem] leading-[1.6] text-graphite">{p.result}</p>
                </li>
              ))}
            </ul>
          </Block>

          {publications.length > 0 && (
          <Block title="Publications">
            <ol className="space-y-4">
              {publications.map((p) => (
                <li key={p.title} className="grid grid-cols-[3.5rem_1fr] gap-x-6">
                  <span className="mono-meta pt-[4px]">{p.year}</span>
                  <div>
                    <p className="font-serif text-[1.15rem] leading-snug">{p.title}</p>
                    <p className="text-[0.875rem] text-graphite">
                      <Authors text={p.authors} />. <i>{p.venue}</i>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>
          )}

          <Block title="Research interests">
            <p className="leading-[1.7]">{interests.map((i) => i.name).join(", ")}</p>
          </Block>

          {awards.length > 0 && (
            <Block title="Awards">
              <ul>
                {awards.map((a) => (
                  <li key={a.title} className="grid grid-cols-[3.5rem_1fr] gap-x-6 py-1">
                    <span className="mono-meta pt-[4px]">{a.year}</span>
                    <span>{a.title}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {certifications.length > 0 && (
            <Block title="Certifications">
              <ul>
                {certifications.map((c) => (
                  <li key={c.title} className="grid grid-cols-[5.5rem_1fr] gap-x-6 py-1">
                    <span className="mono-meta pt-[4px]">{c.year}</span>
                    <span>{c.title}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          <Block title="Activities">
            <ul>
              {service.map((s) => (
                <li key={s} className="py-1">
                  {s}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Toolkit">
            <dl>
              {toolkit.map((t) => (
                <div key={t.group} className="grid grid-cols-[8rem_1fr] gap-x-6 py-1">
                  <dt className="mono-meta pt-[4px]">{t.group}</dt>
                  <dd className="font-mono text-[0.875rem] leading-[1.7]">{t.items}</dd>
                </div>
              ))}
            </dl>
          </Block>
        </div>
      </article>
    </PageShell>
  );
}
