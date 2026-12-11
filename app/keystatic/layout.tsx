import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { editorEnabled } from "@/lib/editor";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = { title: "Site editor", robots: { index: false } };

export default function KeystaticLayout() {
  if (!editorEnabled) notFound();
  // `editor-root` turns off the site's paper grain behind the editor.
  return (
    <div className="editor-root">
      <KeystaticApp />
    </div>
  );
}
