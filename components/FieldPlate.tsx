import Image from "next/image";
import { fieldPlates } from "@/lib/credits";
import type { InterestKey } from "@/lib/site";

// A small square plate for a research field, in the site's duotone. The
// credit is the image's title, so the source is a hover away.
export default function FieldPlate({ field, className = "" }: { field: InterestKey; className?: string }) {
  const plate = fieldPlates[field];
  return (
    <div className={`duotone feather field-plate aspect-square ${className || "w-32"}`} title={plate.credit}>
      <Image src={plate.src} alt={plate.alt} fill sizes="112px" className="object-cover" />
    </div>
  );
}
