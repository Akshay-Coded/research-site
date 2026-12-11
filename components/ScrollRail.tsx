"use client";

import { useEffect, useState } from "react";

// A notebook-margin rail fixed to the left edge on wide screens: a ruled
// line with a tick per section, filled in oxblood as the page is read.
// Sections are found by id, so the rail only lists what the page has.

const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "contents", label: "Writing" },
  { id: "contact", label: "Contact" },
];

export default function ScrollRail() {
  const [progress, setProgress] = useState(0);
  const [marks, setMarks] = useState<{ id: string; label: string; at: number }[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      setMarks(
        SECTIONS.flatMap((s) => {
          const el = document.getElementById(s.id);
          if (!el) return [];
          const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.35;
          return [{ ...s, at: Math.min(1, Math.max(0, top / max)) }];
        }),
      );
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    const late = setTimeout(measure, 800); // after fonts settle
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      clearTimeout(late);
    };
  }, []);

  useEffect(() => {
    const passed = marks.filter((m) => m.at <= progress + 0.001);
    setActive(passed.length ? passed[passed.length - 1].id : null);
  }, [progress, marks]);

  if (!marks.length) return null;

  return (
    <nav
      aria-label="Page sections"
      className="fixed left-6 top-1/2 z-40 hidden h-[56vh] -translate-y-1/2 min-[1560px]:block"
    >
      <div className="relative h-full w-px bg-rule">
        <div className="absolute left-0 top-0 w-px bg-oxblood" style={{ height: `${progress * 100}%` }} />
        {/* Fine ruler ticks, like a notebook margin. */}
        {Array.from({ length: 21 }, (_, i) => (
          <span key={i} className="absolute -left-[2px] h-px w-[5px] bg-rule" style={{ top: `${i * 5}%` }} />
        ))}
        {marks.map((m, i) => {
          const on = active === m.id;
          return (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="group absolute -left-[5px] flex -translate-y-1/2 items-center gap-3"
              style={{ top: `${m.at * 100}%` }}
            >
              <span
                className={`block h-[11px] w-[11px] rounded-full border transition-colors duration-300 ${
                  m.at <= progress ? "border-oxblood bg-oxblood" : "border-ink/40 bg-paper"
                }`}
              />
              <span
                className={`mono-meta whitespace-nowrap transition-opacity duration-300 ${
                  on ? "text-oxblood opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              >
                {String(i + 1).padStart(2, "0")} {m.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
