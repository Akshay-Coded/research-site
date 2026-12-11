"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { TimelineEntry, TimelineKind } from "@/lib/site";

type Entry = Omit<TimelineEntry, "images"> & {
  images: { src: string | null; alt: string; caption?: string; exists: boolean }[];
};

const KINDS: TimelineKind[] = ["Work", "Research", "Education", "Milestone"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function month(d: string) {
  if (d === "now") return "now";
  const [y, m] = d.split("-");
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

function span(e: Entry) {
  return e.end ? `${month(e.start)} – ${month(e.end)}` : month(e.start);
}

// Node shape per kind: filled for work, ring for education, diamond for
// milestones, square for research. A legend explains them.
function Node({ kind, className = "" }: { kind: TimelineKind; className?: string }) {
  const common = "block h-[13px] w-[13px] border-[1.5px] border-oxblood";
  if (kind === "Work") return <span className={`${common} rounded-full bg-oxblood ${className}`} />;
  if (kind === "Education") return <span className={`${common} rounded-full bg-paper ${className}`} />;
  if (kind === "Milestone") return <span className={`${common} rotate-45 bg-paper ${className}`} />;
  return <span className={`${common} bg-paper ${className}`} />;
}

function Photo({ img }: { img: Entry["images"][number] }) {
  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden border border-ink bg-plate">
        {img.exists ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img.src ?? undefined}
            alt={img.alt}
            loading="lazy"
            className="h-full w-full object-cover grayscale-[0.6] transition duration-700 hover:scale-[1.03] hover:grayscale-0"
          />
        ) : (
          <div className="plate flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
            <svg viewBox="0 0 48 36" className="h-8 w-10" fill="none" stroke="var(--color-ink)" strokeWidth="1" aria-hidden="true">
              <rect x="1" y="1" width="46" height="34" />
              <path d="M1 28l13-12 10 9 7-6 16 13" />
              <circle cx="35" cy="10" r="3.5" />
            </svg>
            <p className="mono-meta">
              Add a photo in the editor: <span className="text-ink">/keystatic</span>, Timeline
            </p>
          </div>
        )}
      </div>
      {img.caption && <figcaption className="mono-meta mt-2">{img.caption}</figcaption>}
    </figure>
  );
}

export default function TimelineList({ entries }: { entries: Entry[] }) {
  const [filter, setFilter] = useState<TimelineKind | "All">("All");
  const [fill, setFill] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  const shown = filter === "All" ? entries : entries.filter((e) => e.kind === filter);

  // The spine fills in oxblood down to the middle of the screen.
  useEffect(() => {
    const onScroll = () => {
      const el = listRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const reached = window.innerHeight * 0.55 - r.top;
      setFill(Math.max(0, Math.min(1, reached / r.height)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [filter]);

  // Reveal entries as they scroll in (re-run when the filter changes).
  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-tl]") ?? [];
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [filter]);

  let lastYear = "";

  return (
    <section aria-label="Timeline" className="mx-auto max-w-[1320px] px-5 sm:px-10">
      {/* Filters and legend */}
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-ink py-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the timeline">
          {(["All", ...KINDS] as const).map((k) => {
            const on = filter === k;
            const count = k === "All" ? entries.length : entries.filter((e) => e.kind === k).length;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(k)}
                className={`mono-caps cursor-pointer border px-3 py-1 transition-colors duration-200 ${
                  on ? "border-ink bg-ink text-paper" : "border-rule text-ink hover:border-ink"
                }`}
              >
                {k} <span className={on ? "text-paper/60" : "text-graphite"}>{count}</span>
              </button>
            );
          })}
        </div>
        <ul className="mono-meta flex flex-wrap gap-x-5 gap-y-2">
          {KINDS.map((k) => (
            <li key={k} className="flex items-center gap-2">
              <Node kind={k} /> {k}
            </li>
          ))}
        </ul>
      </div>

      <ol ref={listRef} className="relative pb-20 pt-10 lg:pb-28">
        {/* The spine: a faint rule with an oxblood fill that follows the reader. */}
        <div className="absolute bottom-0 left-[6px] top-0 w-px bg-rule lg:left-[calc(25%+6px)]" aria-hidden="true">
          <div className="w-px bg-oxblood transition-[height] duration-150" style={{ height: `${fill * 100}%` }} />
        </div>

        {shown.map((e, i) => {
          const year = e.start.slice(0, 4);
          const newYear = year !== lastYear;
          lastYear = year;
          return (
            <li key={`${filter}-${e.slug}`} className="relative">
              {newYear && (
                <p
                  className="display relative mb-6 pl-8 text-[clamp(2.4rem,5vw,3.6rem)] leading-none text-ink/15 lg:mb-8 lg:pl-0 lg:w-[25%] lg:pr-10 lg:text-right"
                  aria-hidden="true"
                >
                  {year}
                </p>
              )}
              <article
                data-tl
                style={{ ["--d" as string]: i % 3 }}
                className="tl-entry relative grid gap-x-10 pb-14 pl-8 lg:grid-cols-[25%_1fr] lg:pl-0"
              >
                {/* When and where */}
                <div className="lg:pr-10 lg:text-right">
                  <p className="mono-meta text-ink">{span(e)}</p>
                  <p className="mono-meta mt-1 inline-flex items-center gap-1.5 lg:justify-end">
                    <svg viewBox="0 0 10 14" className="h-3 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
                      <path d="M5 13s4-4.6 4-8a4 4 0 0 0-8 0c0 3.4 4 8 4 8z" />
                      <circle cx="5" cy="5" r="1.4" />
                    </svg>
                    {e.location}
                  </p>
                </div>

                {/* Node on the spine */}
                <span className="absolute left-0 top-[3px] lg:left-[25%]" aria-hidden="true">
                  <Node kind={e.kind} className="tl-node" />
                </span>

                {/* What happened */}
                <div className="mt-3 max-w-[44rem] lg:mt-0 lg:pl-10">
                  <p className="mono-caps text-oxblood">{e.kind}</p>
                  <h2 className="mt-1 font-serif text-[1.7rem] leading-tight">{e.title}</h2>
                  {e.org && <p className="text-[0.9875rem] text-graphite">{e.org}</p>}
                  {e.description.map((d, j) => (
                    <p key={j} className="mt-3 leading-[1.7]">
                      {d}
                    </p>
                  ))}
                  {e.images.length > 0 && (
                    <div className={`mt-6 grid gap-5 ${e.images.length === 1 ? "max-w-[26rem]" : "sm:grid-cols-2"}`}>
                      {e.images.map((img) => (
                        <Photo key={`${img.src}-${img.caption}-${img.alt}`} img={img} />
                      ))}
                    </div>
                  )}
                  {e.links.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
                      {e.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} className="link">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </li>
          );
        })}

        <li className="relative pl-8 lg:pl-[calc(25%+2.5rem)]" aria-hidden="true">
          <span className="absolute left-[2px] top-[6px] block h-[9px] w-[9px] rounded-full bg-ink lg:left-[calc(25%+2px)]" />
          <p className="mono-meta">The beginning</p>
        </li>
      </ol>
    </section>
  );
}
