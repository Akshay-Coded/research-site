import { getSite } from "@/lib/site";

export default async function Contact() {
  const { person } = await getSite();
  return (
    <section id="contact" aria-labelledby="contact-title" className="page-width">
      <div className="grid grid-cols-12 gap-x-6 gap-y-10 border-t border-rule py-24 lg:py-32">
        <h2
          id="contact-title"
          className="display col-span-12 max-w-[18ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.04] lg:col-span-7"
        >
          {person.contactHeadline}
        </h2>
        <div className="col-span-12 self-end lg:col-span-4 lg:col-start-9">
          <p className="leading-[1.65] text-graphite">
            {person.availability}. Send a line about the problem, the data and the timeline. I am in {person.city}.
          </p>
          <a href={`mailto:${person.email}`} className="link mt-6 inline-block font-serif text-[1.5rem]">
            {person.email}
          </a>
        </div>
      </div>
    </section>
  );
}
