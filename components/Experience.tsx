import Link from "next/link";
import { getSite } from "@/lib/site";

export default async function Experience() {
  const { experience, toolkit } = await getSite();
  return (
    <section id="experience" aria-labelledby="experience-title" className="page-width">
      <div className="grid grid-cols-12 gap-x-6 gap-y-16 border-t border-rule py-24 lg:py-32">
        <div data-reveal className="col-span-12 lg:col-span-6">
          <h2 id="experience-title" className="font-serif text-[1.75rem] leading-tight">
            Experience
          </h2>
          <ol className="mt-8 border-t border-rule">
            {experience.map((e) => (
              <li key={e.role + e.years} className="grid grid-cols-[7.5rem_1fr] gap-x-6 border-b border-rule py-4">
                <span className="mono-meta pt-[4px]">{e.years}</span>
                <div>
                  <p className="font-serif text-[1.2rem] leading-snug">{e.role}</p>
                  <p className="text-[0.9375rem] text-graphite">{e.org}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/timeline" className="link mt-6 inline-block text-[0.9375rem]">
            Full timeline, with photos
          </Link>
        </div>

        <div data-reveal style={{ ["--i" as string]: 1 }} className="col-span-12 lg:col-span-5 lg:col-start-8">
          <h2 className="font-serif text-[1.75rem] leading-tight">Toolkit</h2>
          <dl className="mt-8 border-t border-rule">
            {toolkit.map((t) => (
              <div key={t.group} className="grid grid-cols-[7.5rem_1fr] gap-x-6 border-b border-rule py-4">
                <dt className="pt-[2px] text-[0.9375rem] text-graphite">{t.group}</dt>
                <dd className="text-[0.9375rem] leading-[1.65]">{t.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
