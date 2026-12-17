"use client";

import { useSyncExternalStore } from "react";
import { prefersReducedMotion } from "./Motion";

// A bookmark tab stuck to the right edge of every page. It is inked in the
// opposite theme's colours, so it previews what a press will do. The theme
// itself is `data-theme` on <html>, set before first paint by the script in
// app/layout.tsx; with no saved choice it follows the device.

type Theme = "light" | "dark";
const KEY = "theme";
const CHANGED = "themechange";

const current = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function saved(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; // storage is blocked: the choice lasts for this page only
  }
}

// The theme last asked for. During a view transition the page changes a frame
// late, so a quick second press must go by this, not by what is on the page.
let wanted: Theme | null = null;

function apply(theme: Theme) {
  wanted = theme;
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(CHANGED));
}

// Also keeps the page in step with the device's setting and with other tabs.
function subscribe(onChange: () => void) {
  const device = window.matchMedia("(prefers-color-scheme: dark)");
  const follow = () => {
    const choice = saved();
    apply(choice === "dark" || choice === "light" ? choice : device.matches ? "dark" : "light");
  };
  const onDevice = () => {
    if (!saved()) follow();
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) follow();
  };
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onStorage);
  device.addEventListener("change", onDevice);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onStorage);
    device.removeEventListener("change", onDevice);
  };
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(subscribe, current, () => "light");

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = (wanted ?? current()) === "dark" ? "light" : "dark";
    wanted = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {}

    if (!document.startViewTransition || prefersReducedMotion()) {
      apply(next);
      return;
    }

    // The new theme spreads from the tab like ink, out to the far corner.
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => apply(wanted ?? next));
    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 500, easing: "cubic-bezier(0.77, 0, 0.175, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {}); // a second press skips the first spread; the theme is still applied
  };

  return (
    <button type="button" role="switch" aria-checked={theme === "dark"} aria-label="Dark theme" onClick={toggle} className="theme-toggle">
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <mask id="theme-moon">
          <rect width="24" height="24" fill="#fff" />
          <circle className="theme-bite" cx="16.5" cy="8.5" r="6.5" fill="#000" />
        </mask>
        <circle className="theme-disc" cx="12" cy="12" r="5" fill="currentColor" mask="url(#theme-moon)" />
        <circle className="theme-rays" cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeDasharray="1.2 5.869" />
      </svg>
      <span className="theme-label theme-label-dark" aria-hidden="true">Dark</span>
      <span className="theme-label theme-label-light" aria-hidden="true">Light</span>
    </button>
  );
}
