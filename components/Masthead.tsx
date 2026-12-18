import AppBar from "./AppBar";
import { getSite, nav } from "@/lib/site";
import { lossMark } from "@/lib/figures";

// The mark is the hero figure's flat minimum reduced to three contour rings.
function Mark() {
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect width="40" height="40" fill="var(--color-oxblood-fill)" />
      <path d={lossMark()} fill="none" stroke="var(--color-on-fill)" strokeWidth="1.1" />
      <circle cx="20" cy="20" r="1.1" fill="var(--color-on-fill)" />
    </svg>
  );
}

export default async function Masthead() {
  const { person } = await getSite();
  return (
    <AppBar
      name={[person.firstName, person.lastName]}
      items={nav}
      email={person.email}
      mark={<Mark />}
      markPath={lossMark()}
    />
  );
}
