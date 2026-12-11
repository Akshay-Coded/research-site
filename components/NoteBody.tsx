import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { noteComponents } from "@/mdx-components";
import { readNoteBody } from "@/lib/site";

// Renders a note's Markdown (with $maths$) as the site's note typography.
// Notes are compiled as plain Markdown, so braces in LaTeX are safe.
export default async function NoteBody({ slug }: { slug: string }) {
  const { default: Content } = await evaluate(readNoteBody(slug), {
    ...runtime,
    format: "md",
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  });
  return <Content components={noteComponents} />;
}
