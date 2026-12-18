"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

type Item = { label: string; href: string };

// Quick access: a small cube turning slowly in the bottom-left corner. A
// press opens every page of the site, plus the email and a way back up.
// The cube is the loader's cube at rest, so the two read as one object.
export default function QuickMenu({ items, email }: { items: Item[]; email: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Close on Escape (focus back to the cube) or a press anywhere else.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div ref={rootRef} className="quick-menu" data-open={open || undefined}>
      <nav id={panelId} aria-label="Quick access" className="quick-panel" inert={!open}>
        <p className="mono-meta px-4 pb-2 pt-3">Go to</p>
        <ul className="border-t border-rule">
          {[{ label: "Home", href: "/" }, ...items].map((item, i) => {
            const here = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href} style={{ ["--i" as string]: i }}>
                <Link
                  href={item.href}
                  aria-current={here ? "page" : undefined}
                  className="quick-link flex items-baseline justify-between gap-6 px-4 py-2 font-serif text-[1.125rem]"
                >
                  {item.label}
                  {here && <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between gap-4 border-t border-rule px-4 py-3 text-[0.875rem]">
          <button type="button" onClick={copy} className="link">
            {copied ? "Email copied" : "Copy email"}
          </button>
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0 });
              setOpen(false);
            }}
            className="link"
          >
            Back to top
          </button>
        </div>
      </nav>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close quick access" : "Open quick access"}
        onClick={() => setOpen((o) => !o)}
        className="quick-button"
      >
        <span className="qcube" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((f) => (
            <span key={f} className="qcube-face" />
          ))}
        </span>
      </button>
    </div>
  );
}
