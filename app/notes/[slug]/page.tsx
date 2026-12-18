import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageHeader";
import NoteBody from "@/components/NoteBody";
import { formatDate } from "@/lib/notes";
import { getSite } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { noteArticle } from "@/lib/structured-data";

export const dynamicParams = false;

export async function generateStaticParams() {
  const { notes } = await getSite();
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { notes } = await getSite();
  const n = notes.find((x) => x.slug === slug);
  return n ? { title: n.title, description: n.summary, alternates: { canonical: `/notes/${slug}` } } : {};
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { notes } = await getSite();
  const index = notes.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const note = notes[index];
  const older = notes[index + 1];
  const newer = notes[index - 1];
  const article = await noteArticle(slug);

  return (
    <PageShell>
      {article && <JsonLd data={article} />}
      <article className="page-width">
        {/* Notes read in a 38rem column. */}
        <div className="mx-auto max-w-[38rem] pb-16 pt-14 lg:pb-24 lg:pt-20">
          <p className="enter text-[0.9375rem] text-graphite">
            <Link href="/notes" className="hover:underline">
              Writing
            </Link>
          </p>
          <h1 style={{ ["--delay" as string]: "50ms" }} className="enter display mt-4 text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.02]">{note.title}</h1>
          <p style={{ ["--delay" as string]: "90ms" }} className="enter mono-meta mt-5">
            <time dateTime={note.date}>{formatDate(note.date)}</time>
          </p>
          <p style={{ ["--delay" as string]: "120ms" }} className="enter mt-6 border-t border-ink pt-6 font-serif text-[1.25rem] italic leading-[1.55]">{note.summary}</p>

          <div className="mt-6">
            <NoteBody slug={slug} />
          </div>

          <nav aria-label="More notes" className="mt-16 grid gap-6 border-t border-ink pt-6 sm:grid-cols-2">
            {newer ? (
              <div>
                <p className="mono-meta">Newer</p>
                <Link href={`/notes/${newer.slug}`} className="font-serif text-[1.2rem] leading-snug hover:text-oxblood">
                  {newer.title}
                </Link>
              </div>
            ) : (
              <span />
            )}
            {older && (
              <div className="sm:text-right">
                <p className="mono-meta">Older</p>
                <Link href={`/notes/${older.slug}`} className="font-serif text-[1.2rem] leading-snug hover:text-oxblood">
                  {older.title}
                </Link>
              </div>
            )}
          </nav>
        </div>
      </article>
    </PageShell>
  );
}
