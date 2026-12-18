// A section that opens in place: a native <details>, so it works without
// scripts and with the keyboard. Two looks:
//   pill  a ruled row with an oxblood "Show" pill at the right
//   bar   a solid oxblood bar across the column, for the main things to open
// In both, a plus turns into a minus, and the height eases open where the
// browser can animate to `auto` (see .disclose in app/globals.css).
export function DisclosureIcon() {
  return <span className="disclose-icon" aria-hidden="true" />;
}

export default function Disclosure({
  title,
  count,
  children,
  variant = "pill",
  className = "",
}: {
  title: string;
  count?: string;
  children: React.ReactNode;
  variant?: "pill" | "bar";
  className?: string;
}) {
  if (variant === "bar") {
    return (
      <details className={`disclose disclose-bar-wrap ${className}`}>
        <summary className="disclose-summary disclose-bar flex items-center justify-between gap-6 px-5 py-4 sm:px-6">
          <span className="flex items-baseline gap-3">
            <span className="font-serif text-[1.375rem] leading-tight">{title}</span>
            {count && <span className="font-mono text-[0.75rem] opacity-80">{count}</span>}
          </span>
          <span className="flex items-center gap-3 text-[0.875rem]">
            <span className="disclose-show">Show</span>
            <span className="disclose-hide">Hide</span>
            <DisclosureIcon />
          </span>
        </summary>
        <div className="disclose-body">{children}</div>
      </details>
    );
  }
  return (
    <details className={`disclose border-t border-rule ${className}`}>
      <summary className="disclose-summary flex items-center justify-between gap-6 py-5">
        <span className="flex items-baseline gap-3">
          <span className="font-serif text-[1.375rem] leading-tight">{title}</span>
          {count && <span className="mono-meta">{count}</span>}
        </span>
        <span className="disclose-pill">
          <span className="disclose-show">Show</span>
          <span className="disclose-hide">Hide</span>
          <DisclosureIcon />
        </span>
      </summary>
      <div className="disclose-body">{children}</div>
    </details>
  );
}
