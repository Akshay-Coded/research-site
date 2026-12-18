"use client";

import { useEffect, useRef, useState } from "react";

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
  const [marks, setMarks] = useState<{ id: string; label: string; at: number }[]>([]);
  // How many section marks the reader has passed. Changes only when a mark
  // is crossed, so React renders a handful of times per page, not per frame.
  const [passed, setPassed] = useState(0);
  const fillRef = useRef<HTMLDivElement>(null);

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
    measure();
    window.addEventListener("resize", measure);
    const late = setTimeout(measure, 800); // after fonts settle
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(late);
    };
  }, []);

  // The fill tracks the scroll 1:1: a transform written once per frame.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`;
      setPassed(marks.filter((m) => m.at <= progress + 0.001).length);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [marks]);

  if (!marks.length) return null;

  return (
    <nav
      aria-label="Page sections"
      className="fixed left-4 top-1/2 z-40 hidden h-[56vh] -translate-y-1/2 xl:block min-[1560px]:left-6"
    >
      <div className="relative h-full w-px bg-rule">
        <div ref={fillRef} className="absolute inset-y-0 left-0 w-px origin-top bg-teal" style={{ transform: "scaleY(0)" }} />
        {/* Fine ruler ticks, like a notebook margin. */}
        {Array.from({ length: 21 }, (_, i) => (
          <span key={i} className="absolute -left-[2px] h-px w-[5px] bg-rule" style={{ top: `${i * 5}%` }} />
        ))}
        {marks.map((m, i) => {
          const reached = i < passed;
          const on = i === passed - 1;
          return (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="group absolute -left-[5px] flex -translate-y-1/2 items-center gap-3"
              style={{ top: `${m.at * 100}%` }}
            >
              <span
                className={`block h-[11px] w-[11px] rounded-full border transition-colors duration-150 ${
                  reached ? "border-teal bg-teal" : "border-ink/40 bg-paper"
                }`}
              />
              <span
                className={`mono-meta whitespace-nowrap rounded-sm bg-paper/90 px-1 transition-opacity duration-300 ${
                  on ? "text-teal opacity-0 group-hover:opacity-100 min-[1560px]:opacity-100" : "opacity-0 group-hover:opacity-100"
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
