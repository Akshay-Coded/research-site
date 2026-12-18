import { getSite } from "@/lib/site";

// What I am learning now: a short plain list. `bare` drops the heading, for
// use inside a disclosure that already names it.
export default async function LearningLog({ bare = false }: { bare?: boolean }) {
  const { learning } = await getSite();
  const list = (
    <ul className={bare ? "grid gap-x-10 sm:grid-cols-2" : "mt-3 border-t border-rule"}>
      {learning.map((l) => (
        <li key={l.topic} className="border-b border-rule py-3">
          <p className="font-serif text-[1.1rem] leading-snug">{l.topic}</p>
          <p className="text-[0.875rem] leading-snug text-graphite">{l.detail}</p>
        </li>
      ))}
    </ul>
  );
  if (bare) return list;
  return (
    <div className="mt-12 max-w-[17rem]">
      <h3 className="text-[0.9375rem] text-graphite">Currently learning</h3>
      {list}
    </div>
  );
}
