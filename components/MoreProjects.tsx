"use client";

import { useId, useState } from "react";

// The rest of the project list, folded away under an oxblood bar. Opening
// it slides the hidden rows in directly below the ones already shown, so
// the list reads as one; the bar moves down to the end and becomes "Fewer".
// The height animates through a grid row (0fr to 1fr), which every current
// browser can do.
export default function MoreProjects({ count, children }: { count: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="more" data-open={open || undefined}>
      <div id={id} className="more-body" inert={!open}>
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="disclose-bar mt-8 flex w-full items-center justify-between gap-6 px-5 py-4 text-left sm:px-6"
      >
        <span className="flex items-baseline gap-3">
          <span className="font-serif text-[1.375rem] leading-tight">{open ? "Fewer projects" : "More projects"}</span>
          <span className="font-mono text-[0.75rem] opacity-80">{open ? "" : `${count} more`}</span>
        </span>
        <span className="flex items-center gap-3 text-[0.875rem]">
          {open ? "Hide" : "Show"}
          <span className="disclose-icon" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
