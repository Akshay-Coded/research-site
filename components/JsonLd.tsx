// Structured data for search engines: facts in schema.org's vocabulary,
// read by Google directly rather than inferred from the page. "<" is
// escaped so text in the data cannot close the script tag.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
