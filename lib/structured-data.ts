// The schema.org records the site publishes, built from the same content as
// the pages, so editing a profile in Keystatic updates them too.

import { firstSentence, getSite, siteUrl } from "@/lib/site";

// "PwC India (Advisory), Chennai" → "PwC India (Advisory)"
const orgName = (org: string) => org.split(",")[0].trim();

// You as a person, and the site as yours. On the home page: it is what lets
// Google connect searches for your name to this site.
export async function personAndSite() {
  const { person, about, spec, interests, experience } = await getSite();
  const name = `${person.firstName} ${person.lastName}`;
  const current = experience[0];
  const degree = experience.find((e) => /^graduated/i.test(e.years) || /\b(B\.?Tech|B\.?Sc|M\.?Sc|Ph\.?D)\b/.test(e.role));
  const exploring = spec.find((s) => s.key === "Exploring")?.value.split(",").map((x) => x.trim()) ?? [];
  const [city, country] = person.location.split(",").map((x) => x.trim());
  const personId = `${siteUrl}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name,
        url: siteUrl,
        ...(about.photo.src && { image: new URL(about.photo.src, siteUrl).href }),
        description: firstSentence(person.statement),
        ...(current && {
          jobTitle: current.role,
          worksFor: { "@type": "Organization", name: orgName(current.org) },
        }),
        ...(degree && { alumniOf: { "@type": "CollegeOrUniversity", name: orgName(degree.org) } }),
        address: { "@type": "PostalAddress", addressLocality: city, ...(country && { addressCountry: country }) },
        knowsAbout: [...interests.map((i) => i.name), ...exploring],
        sameAs: person.links.map((l) => l.href),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name,
        url: siteUrl,
        author: { "@id": personId },
      },
    ],
  };
}

// A note as an article by you, with its date.
export async function noteArticle(slug: string) {
  const { person, notes } = await getSite();
  const n = notes.find((x) => x.slug === slug);
  if (!n) return null;
  const url = `${siteUrl}/notes/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: n.title,
    description: n.summary,
    url,
    mainEntityOfPage: url,
    ...(n.date && { datePublished: n.date }),
    image: `${siteUrl}/opengraph-image`,
    author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: `${person.firstName} ${person.lastName}`, url: siteUrl },
  };
}
