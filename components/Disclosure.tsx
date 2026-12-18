// A section that opens in place: a native <details>, so it works without
// scripts and with the keyboard. The oxblood pill and the plus that turns
// into a minus say it can be opened; the height animates where the browser
// can animate to `auto` (see .disclose in app/globals.css).
export function DisclosureIcon() {
  return <span className="disclose-icon" aria-hidden="true" />;
}

export default function Disclosure({
  title,
  count,
  children,
  className = "",
}: {
  title: string;
  count?: string;
  children: React.ReactNode;
  className?: string;
}) {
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
