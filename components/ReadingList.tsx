import { getSite, type InterestKey } from "@/lib/site";

// Papers that shaped my interests, each with a line on why it matters to me.
export default async function ReadingList({ area }: { area?: InterestKey }) {
  const { readingList, interests } = await getSite();
  const items = area ? readingList.filter((r) => r.area === area) : readingList;
  const nameOf = (k: InterestKey) => interests.find((i) => i.key === k)?.name ?? "";
  return (
    <ol>
      {items.map((r) => (
        <li
          key={r.title}
          data-reveal
          className="grid grid-cols-[3.5rem_1fr] gap-x-6 border-b border-rule py-5 md:grid-cols-[3.5rem_minmax(0,1fr)_10rem]"
        >
          <span className="mono-meta pt-[5px]">{r.year}</span>
          <div>
            <a href={r.href} className="font-serif text-[1.2rem] leading-snug hover:text-oxblood">
              {r.title}
            </a>
            <p className="mt-1 text-[0.875rem] text-graphite">
              {r.authors.replace(/\.$/, "")}. <i>{r.venue}</i>
            </p>
            <p className="mt-2 text-[0.9375rem] leading-[1.6]">{r.why}</p>
          </div>
          {!area && <p className="mono-meta col-start-2 mt-2 md:col-start-auto md:mt-0 md:pt-[5px] md:text-right">{nameOf(r.area)}</p>}
        </li>
      ))}
    </ol>
  );
}
