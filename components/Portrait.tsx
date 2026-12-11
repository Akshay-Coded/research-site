// The About page photo, framed like a figure plate. With no photo yet, a
// placeholder frame shows where it will go.
export default function Portrait({ src, alt, caption }: { src: string | null; alt: string; caption: string }) {
  const exists = !!src;

  return (
    <figure data-reveal>
      <div className="relative">
        {/* Offset oxblood rule behind the frame, like a mounted print. */}
        <div className="absolute inset-0 translate-x-3 translate-y-3 border border-oxblood" aria-hidden="true" />
        <div className="relative aspect-[4/5] overflow-hidden border border-ink bg-plate">
          {exists ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src ?? undefined}
              alt={alt}
              className="h-full w-full object-cover grayscale-[0.85] contrast-[1.05] transition duration-700 hover:grayscale-0"
            />
          ) : (
            <div className="plate flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
              <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none" stroke="var(--color-ink)" strokeWidth="1" aria-hidden="true">
                <circle cx="40" cy="30" r="13" />
                <path d="M14 74c3-16 14-24 26-24s23 8 26 24" />
              </svg>
              <p className="mono-caps">Your photo here</p>
              <p className="mono-meta">
                Add it in the editor: <span className="text-ink">/keystatic</span>, About page
              </p>
            </div>
          )}
          {/* Registration marks in the corners. */}
          {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "bottom-2 left-2 border-b border-l", "bottom-2 right-2 border-b border-r"].map((c) => (
            <span key={c} className={`absolute h-3 w-3 border-paper/80 ${c}`} aria-hidden="true" />
          ))}
        </div>
      </div>
      <figcaption className="mono-meta mt-6">{caption}</figcaption>
    </figure>
  );
}
