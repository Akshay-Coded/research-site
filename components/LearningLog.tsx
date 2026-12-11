import { getSite } from "@/lib/site";

// What I am learning now, as ruled rows with progress bars that fill in
// when the list scrolls into view.
export default async function LearningLog() {
  const { learning } = await getSite();
  return (
    <div data-reveal className="learning mt-10 max-w-[17rem]">
      <h3 className="mono-meta border-b border-ink pb-2">Currently learning</h3>
      <ul>
        {learning.map((l, i) => (
          <li key={l.topic} className="border-b border-rule py-3">
            <p className="font-serif text-[1.1rem] leading-snug">{l.topic}</p>
            <p className="text-[0.8125rem] leading-snug text-graphite">{l.detail}</p>
            <div className="mt-2 h-[3px] w-full bg-rule" aria-hidden="true">
              <div
                className="learn-bar h-full bg-oxblood"
                style={{ width: `${l.progress * 100}%`, ["--i" as string]: i }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mono-meta mt-3">Bars are a rough sense of progress, not a score.</p>
    </div>
  );
}
