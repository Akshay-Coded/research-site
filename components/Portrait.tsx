import Image from "next/image";

// The About page photo, in the site's duotone. With no photo yet, a plain
// frame says where it will go.
export default function Portrait({ src, alt, caption }: { src: string | null; alt: string; caption: string }) {
  return (
    <figure>
      {src ? (
        <div className="duotone relative aspect-[4/5]">
          <Image src={src} alt={alt} fill preload sizes="(min-width: 64rem) 22rem, 90vw" className="object-cover" />
        </div>
      ) : (
        <div className="plate flex aspect-[4/5] flex-col items-center justify-center gap-2 border border-rule p-6 text-center">
          <p className="text-[0.9375rem]">Your photo here</p>
          <p className="mono-meta">
            Add it in the editor: <span className="text-ink">/keystatic</span>, About page
          </p>
        </div>
      )}
      <figcaption className="mono-meta mt-3">{caption}</figcaption>
    </figure>
  );
}
