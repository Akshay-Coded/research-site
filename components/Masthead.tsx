import Link from "next/link";
import { getSite, nav } from "@/lib/site";
import { lossMark } from "@/lib/figures";

// The mark is the hero figure's flat minimum reduced to three contour rings.
function Mark() {
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect width="40" height="40" fill="var(--color-ink)" />
      <path d={lossMark()} className="mark-rings" fill="none" stroke="var(--color-paper)" strokeWidth="1.1" />
      <circle cx="20" cy="20" r="1.1" fill="var(--color-paper)" />
    </svg>
  );
}

export default async function Masthead() {
  const { person } = await getSite();
  return (
    <header className="mx-auto max-w-[1320px] px-5 sm:px-10">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-rule py-5">
        <Link href="/" className="flex items-center gap-3" aria-label={`${person.firstName} ${person.lastName}, home`}>
          <Mark />
          <span className="font-serif text-[1.3rem] leading-[1.02] tracking-[-0.01em]">
            {person.firstName}
            <br />
            {person.lastName}
          </span>
        </Link>

        <p className="mono-caps hidden justify-self-center md:block" aria-hidden="true">
          Engineering and research
        </p>

        <nav aria-label="Primary" className="justify-self-end">
          <ul className="hidden gap-6 text-[0.875rem] lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link decoration-transparent hover:decoration-oxblood">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#contents" className="link text-[0.875rem] lg:hidden">
            Contents
          </Link>
        </nav>
      </div>
    </header>
  );
}
