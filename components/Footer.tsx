import { getSite } from "@/lib/site";

export default async function Footer() {
  const { person } = await getSite();
  return (
    <footer className="mx-auto max-w-[1320px] px-5 sm:px-10">
      <div className="flex flex-col gap-3 border-t border-ink py-6 text-[0.8125rem] sm:flex-row sm:items-baseline sm:justify-between">
        <p>
          © 2026 {person.firstName} {person.lastName}, {person.location}
        </p>
        <ul className="flex gap-6">
          {person.links.map((l) => (
            <li key={l.label}>
              <a className="link" href={l.href}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-graphite">Set in Newsreader and IBM Plex. Figures drawn from code.</p>
      </div>
    </footer>
  );
}
