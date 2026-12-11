import LocalTime from "./LocalTime";
import { getSite } from "@/lib/site";

export default async function Contact() {
  const { person } = await getSite();
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-[1320px] px-5 sm:px-10">
      <div className="grid grid-cols-12 gap-x-6 gap-y-8 border-t border-ink py-16 lg:py-24">
        <h2
          id="contact-title"
          data-reveal
          className="display col-span-12 max-w-[18ch] text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.02] lg:col-span-7"
        >
          {person.contactHeadline}
        </h2>
        <div data-reveal style={{ ["--d" as string]: 2 }} className="col-span-12 flex flex-col self-stretch lg:col-span-4 lg:col-start-9">
          <div className="mb-auto border-t border-ink pb-10 pt-4">
            <p className="flex items-center gap-3 text-[0.9375rem]">
              <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-oxblood" aria-hidden="true" />
              {person.availability}
            </p>
            <div className="mt-3">
              <LocalTime city={person.city} timeZone={person.timeZone} />
            </div>
          </div>
          <p className="text-[0.9375rem] leading-[1.6] text-graphite">
            Send a line about the problem, the data and the timeline.
          </p>
          <a href={`mailto:${person.email}`} className="link mt-3 inline-block font-serif text-[1.6rem]">
            {person.email}
          </a>
        </div>
      </div>
    </section>
  );
}
