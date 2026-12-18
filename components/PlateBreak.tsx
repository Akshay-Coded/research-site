import Image from "next/image";
import type { Plate } from "@/lib/credits";

// A full-bleed plate between sections: a pause in the reading.
export default function PlateBreak({ plate, flip = false }: { plate: Plate; flip?: boolean }) {
  return (
    <figure data-reveal className="plate-reveal my-0">
      <div className={`duotone ${flip ? "duotone-flip" : ""} relative h-[min(56vw,520px)] w-full`}>
        <Image src={plate.src} alt={plate.alt} fill sizes="100vw" className="object-cover" />
      </div>
      <figcaption className="page-width mono-meta mt-3">{plate.credit}</figcaption>
    </figure>
  );
}
