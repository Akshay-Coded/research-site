import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, PageShell } from "@/components/PageHeader";
import { formatDate } from "@/lib/notes";
import { getSite } from "@/lib/site";

const intro =
  "Short notes on methods I use and results that surprised me. Each one is written to be read in ten minutes.";

export const metadata: Metadata = { title: "Writing", description: intro, alternates: { canonical: "/notes" } };

export default async function NotesPage() {
  const { notes } = await getSite();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Research notes"
        title="Writing"
        intro={intro}
        aside={
          <p>
            {notes.length} notes so far. The latest is from {formatDate(notes[0].date)}.
          </p>
        }
      />
      <section aria-label="All notes" className="page-width">
        <ol className="border-t border-ink pb-16 lg:pb-24">
          {notes.map((n) => (
            <li key={n.slug} className="row-hover grid grid-cols-12 gap-x-6 gap-y-2 border-b border-rule px-3 py-8 transition-colors duration-150 sm:px-4 hover:bg-plate/60">
              <time dateTime={n.date} className="mono-meta col-span-12 pt-[10px] lg:col-span-2">
                {formatDate(n.date)}
              </time>
              <div className="col-span-12 lg:col-span-8">
                <h2 className="display text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.05]">
                  <Link href={`/notes/${n.slug}`} className="row-title">
                    {n.title} <span className="row-arrow text-[0.6em]" aria-hidden="true">→</span>
                  </Link>
                </h2>
                <p className="mt-3 max-w-[38rem] leading-[1.7]">{n.summary}</p>
                <Link href={`/notes/${n.slug}`} className="link mt-3 inline-block text-[0.9375rem]">
                  Read the note
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </PageShell>
  );
}
