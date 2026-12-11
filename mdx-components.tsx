import type { MDXComponents } from "mdx/types";

// Typography for research notes, used by components/NoteBody.tsx.
// reading column; headings use the serif, prose uses the sans.
export const noteComponents: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-14 mb-4 font-serif text-[1.75rem] leading-tight text-ink" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-10 mb-3 font-serif text-[1.35rem] leading-snug text-ink" {...props} />
  ),
  p: (props) => <p className="my-5 text-[1.0625rem] leading-[1.7]" {...props} />,
  a: (props) => <a className="link" {...props} />,
  blockquote: (props) => (
    <blockquote className="my-8 border-l border-ink pl-6 font-serif text-xl italic" {...props} />
  ),
  code: (props) => <code className="font-mono text-[0.9em]" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return noteComponents;
}
