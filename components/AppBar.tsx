"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

type Item = { label: string; href: string };

// The top bar. At the top of a page it is the full masthead; once the page
// scrolls it contracts into a circle in the top-right corner (a clip-path
// morph, so the bar itself becomes the circle), where a small cube turns
// slowly: the logo cube, as in the loader. A press on the circle opens quick access to every page. On small
// screens the circle is always there, in place of the inline links.
export default function AppBar({
  name,
  items,
  email,
  mark,
  markPath,
}: {
  name: [string, string];
  items: Item[];
  email: string;
  mark: React.ReactNode;
  /** The logo's contour rings, drawn on every face of the cube. */
  markPath: string;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLButtonElement>(null);

  // Collapse once the page has scrolled past the bar.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setCollapsed(window.scrollY > 72);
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
  }, []);

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Close on Escape (focus back to the circle) or a press anywhere else.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        orbRef.current?.focus();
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

  const isHere = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header ref={rootRef} className="appbar" data-collapsed={collapsed || undefined} data-open={open || undefined}>
      <div className="appbar-bar">
        <div className="page-width">
          <div className="appbar-content flex items-center justify-between gap-6 border-b border-rule py-5">
            <Link href="/" className="flex items-center gap-3" aria-label={`${name[0]} ${name[1]}, home`}>
              {mark}
              <span className="font-serif text-[1.3rem] leading-[1.02] tracking-[-0.01em]">
                {name[0]}
                <br />
                {name[1]}
              </span>
            </Link>
            <nav aria-label="Primary">
              <ul className="hidden gap-8 text-[0.9375rem] lg:flex">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isHere(item.href) ? "page" : undefined}
                      className="link decoration-transparent hover:decoration-oxblood aria-[current=page]:decoration-oxblood"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      <button
        ref={orbRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close quick access" : "Open quick access"}
        onClick={() => setOpen((o) => !o)}
        className="appbar-orb"
      >
        <span className="qcube" aria-hidden="true">
          {/* The logo cube, as in the loader: the mark on every face. */}
          {[0, 1, 2, 3, 4, 5].map((f) => (
            <svg key={f} viewBox="0 0 40 40" className="qcube-face">
              <path d={markPath} fill="none" stroke="var(--color-on-fill)" strokeWidth="2" />
              <circle cx="20" cy="20" r="1.6" fill="var(--color-on-fill)" />
            </svg>
          ))}
        </span>
      </button>

      <nav id={panelId} aria-label="Quick access" className="quick-panel" inert={!open}>
        <p className="mono-meta px-4 pb-2 pt-3">Go to</p>
        <ul className="border-t border-rule">
          {[{ label: "Home", href: "/" }, ...items].map((item, i) => (
            <li key={item.href} style={{ ["--i" as string]: i }}>
              <Link
                href={item.href}
                aria-current={isHere(item.href) ? "page" : undefined}
                className="quick-link flex items-baseline justify-between gap-6 px-4 py-2 font-serif text-[1.125rem]"
              >
                {item.label}
                {isHere(item.href) && <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />}
              </Link>
            </li>
          ))}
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
    </header>
  );
}
