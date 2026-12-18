import Link from "next/link";
import { getSite, nav } from "@/lib/site";

export default async function Footer() {
  const { person } = await getSite();
  return (
    <footer className="page-width">
      <div className="grid gap-y-8 border-t border-rule py-12 text-[0.9375rem] max-sm:pb-24 md:grid-cols-12 md:gap-x-6">
        <nav id="site-index" aria-label="Site index" className="md:col-span-6">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
            <li>
              <Link href="/" className="link decoration-transparent hover:decoration-oxblood">
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link decoration-transparent hover:decoration-oxblood">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-2 md:col-span-5 md:col-start-8 md:items-end md:text-right">
          <ul className="flex gap-6">
            {person.links.map((l) => (
              <li key={l.label}>
                <a className="link" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-graphite">
            © 2026 {person.firstName} {person.lastName}, {person.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
