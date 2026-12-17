// The site's content, read from the files in content/ that the Keystatic
// editor writes (see keystatic.config.ts). Components call getSite() and get
// everything in the shapes the pages need. Edit content in the editor at
// /keystatic, or edit the JSON and .mdoc files directly.

import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "@/keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

// The site's public address. Canonical links, the sitemap and link previews
// are built from it, so search engines treat this as the one real address.
export const siteUrl = "https://www.akshayrajinikanth.com";

// The first sentence of a paragraph, for descriptions that must stay short
// (search results show about 160 characters).
export function firstSentence(text: string) {
  return text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;
}

// Site structure, not content: the pages that exist.
export const nav = [
  { label: "Work", href: "/work" },
  { label: "Research", href: "/research" },
  { label: "Writing", href: "/notes" },
  { label: "Timeline", href: "/timeline" },
  { label: "About", href: "/about" },
  { label: "CV", href: "/cv" },
];

export type Kind = "Independent research" | "Internship" | "Learning project" | "Side project" | "Engineering";
export type FigureKind = "none" | "gray-scott";
export type TimelineKind = "Work" | "Research" | "Education" | "Milestone";
export type InterestKey = "compbio" | "sciml" | "reliable";
export type Link = { label: string; href: string };

export interface CaseStudy {
  role: string;
  duration: string;
  problem: string;
  approach: string[];
  outcome: string;
  learned: string;
  next: string;
}

export interface Project {
  id: string; // e.g. P.04
  slug: string;
  title: string;
  kind: Kind;
  year: string;
  featured: boolean;
  summary: string;
  result: string;
  stack: string;
  links: Link[]; // includes the case-study link first
  started: string;
  status: string;
  highlights: { value: string; label: string }[];
  figure: FigureKind;
  figureCaption: string;
  caseStudy: CaseStudy;
}

export interface TimelineEntry {
  slug: string;
  start: string;
  end?: string;
  title: string;
  org?: string;
  location: string;
  kind: TimelineKind;
  description: string[];
  images: { src: string | null; alt: string; caption?: string }[];
  links: Link[];
}

export interface NoteMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  pull?: string;
  pullCaption?: string;
}

function need<T>(value: T | null, what: string): T {
  if (value === null) throw new Error(`Missing content: ${what}. Open /keystatic to create it.`);
  return value;
}

// One read per request (or per build), shared by every component.
export const getSite = cache(async () => {
  const [profile, about, research, cvData, projectEntries, timelineEntries, noteEntries] = await Promise.all([
    reader.singletons.profile.read(),
    reader.singletons.about.read(),
    reader.singletons.research.read(),
    reader.singletons.cv.read(),
    reader.collections.projects.all(),
    reader.collections.timeline.all(),
    reader.collections.notes.all(),
  ]);

  const p = need(profile, "Profile and homepage");
  const a = need(about, "About page");
  const r = need(research, "Research interests and reading");
  const c = need(cvData, "CV, experience and toolkit");

  const person = {
    firstName: p.firstName,
    lastName: p.lastName,
    role: p.role,
    statement: p.statement,
    email: p.email,
    location: p.location,
    city: p.city,
    timeZone: p.timeZone,
    availability: p.availability,
    contactHeadline: p.contactHeadline,
    links: [...p.links],
  };

  // Highest project number first: P.04, P.03, ...
  const allProjects: Project[] = projectEntries
    .map(({ slug, entry: e }) => ({
      id: e.number,
      slug,
      title: e.title,
      kind: e.kind as Kind,
      year: e.year,
      featured: e.featured,
      summary: e.summary,
      result: e.result,
      stack: e.stack,
      links: [{ label: "Case study", href: `/work/${slug}` }, ...e.links],
      started: e.started,
      status: e.status,
      highlights: [...e.highlights],
      figure: e.figure as FigureKind,
      figureCaption: e.figureCaption,
      caseStudy: { ...e.caseStudy, approach: [...e.caseStudy.approach] },
    }))
    .sort((x, y) => y.id.localeCompare(x.id, undefined, { numeric: true }));

  const featured = allProjects.find((x) => x.featured) ?? allProjects[0];
  const projects = allProjects.filter((x) => x !== featured);

  const timeline: TimelineEntry[] = timelineEntries
    .map(({ slug, entry: e }) => ({
      slug,
      start: e.start,
      end: e.end || undefined,
      title: e.title,
      org: e.org || undefined,
      location: e.location,
      kind: e.kind as TimelineKind,
      description: [...e.description],
      images: e.images.map((i) => ({ src: i.image, alt: i.alt, caption: i.caption || undefined })),
      links: [...e.links],
    }))
    .sort((x, y) => y.start.localeCompare(x.start));

  const notes: NoteMeta[] = noteEntries
    .map(({ slug, entry: e }) => ({
      slug,
      title: e.title,
      date: e.date ?? "",
      summary: e.summary,
      pull: e.pull || undefined,
      pullCaption: e.pullCaption || undefined,
    }))
    .sort((x, y) => y.date.localeCompare(x.date));

  const firstNoteYear = notes.length ? notes[notes.length - 1].date.slice(0, 4) : "";

  return {
    person,
    spec: [...p.spec],
    about: {
      photo: { src: a.photo, alt: a.photoAlt },
      intro: a.intro,
      paragraphs: [...a.paragraphs],
      now: [...a.now],
    },
    interests: r.interests.map((i) => ({ key: i.glyph as InterestKey, name: i.name, text: i.text })),
    learning: r.learning.map((l) => ({ topic: l.topic, detail: l.detail, progress: (l.progress ?? 0) / 100 })),
    readingList: r.readingList.map((x) => ({ ...x, area: x.area as InterestKey })),
    publications: r.publications.map((x) => ({ ...x, links: [...x.links] })),
    experience: [...c.experience],
    toolkit: [...c.toolkit],
    awards: [...c.awards],
    certifications: [...c.certifications],
    service: [...c.activities],
    allProjects,
    featured,
    projects,
    timeline,
    notes,
    contents: [
      { label: "Work", detail: `${allProjects.length} projects, with code`, href: "/work" },
      { label: "Research", detail: "Interests and papers", href: "/research" },
      { label: "Writing", detail: notes.length ? `${notes.length} notes since ${firstNoteYear}` : "Notes", href: "/notes" },
      { label: "About", detail: "Background and contact", href: "/about" },
    ],
    cv: { label: "CV", detail: `One page, updated ${c.updated}`, href: "/cv" },
  };
});

export type Site = Awaited<ReturnType<typeof getSite>>;

// The body of a note, without its frontmatter.
export function readNoteBody(slug: string): string {
  const file = path.join(process.cwd(), "content", "notes", `${slug}.mdoc`);
  return fs.readFileSync(file, "utf8").replace(/^---\n[\s\S]*?\n---\n?/, "");
}

// Whether a file under public/ exists, for photo placeholders.
export function publicFileExists(src: string | null | undefined): boolean {
  return !!src && fs.existsSync(path.join(process.cwd(), "public", src));
}

// "GrayDiff: a differentiable surrogate" → ["GrayDiff", "A differentiable surrogate"].
export function splitTitle(title: string): [string, string] {
  const i = title.indexOf(": ");
  if (i < 0) return [title, ""];
  const rest = title.slice(i + 2);
  return [title.slice(0, i), rest.charAt(0).toUpperCase() + rest.slice(1)];
}
