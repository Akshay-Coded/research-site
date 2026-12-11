// Keystatic: the content editor for this site.
// Run `npm run dev` and open http://localhost:3000/keystatic
//
// Every form below maps to files in content/. Saving in the editor writes
// those files; the pages read them through lib/site.ts. The editor is only
// available while developing locally (see app/keystatic/).

import { collection, config, fields, singleton } from "@keystatic/core";

const link = fields.object({
  label: fields.text({ label: "Label" }),
  href: fields.text({ label: "Link", description: "A full URL, or a path on this site such as /notes" }),
});

const glyphOptions = [
  { label: "Computational biology (network glyph)", value: "compbio" },
  { label: "Scientific ML (operator glyph)", value: "sciml" },
  { label: "Reliable ML (calibration glyph)", value: "reliable" },
] as const;

export default config({
  // Local files in `npm run dev`; commits to GitHub in production and in
  // `npm run dev:github`. See lib/editor.ts.
  storage:
    process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE !== "github"
      ? { kind: "local" }
      : { kind: "github", repo: { owner: "Akshay-Coded", name: "research-site" } },

  ui: {
    brand: { name: "Site editor" },
    navigation: {
      "About you": ["profile", "about", "cv"],
      Work: ["projects", "timeline"],
      Research: ["research", "notes"],
    },
  },

  singletons: {
    profile: singleton({
      label: "Profile and homepage",
      path: "content/settings/profile",
      format: { data: "json" },
      schema: {
        firstName: fields.text({ label: "First name" }),
        lastName: fields.text({ label: "Last name" }),
        role: fields.text({ label: "Role", description: "One line under your name on the homepage" }),
        statement: fields.text({ label: "Statement", multiline: true, description: "The short paragraph in the homepage opening" }),
        email: fields.text({ label: "Email" }),
        location: fields.text({ label: "Location", description: "Shown in the footer, e.g. Bengaluru, India" }),
        city: fields.text({ label: "City", description: "Used by the live clock in the contact section" }),
        timeZone: fields.text({ label: "Time zone", description: "IANA name, e.g. Asia/Kolkata, Europe/London" }),
        availability: fields.text({ label: "Availability line", description: "Shown with a pulsing dot in the contact section" }),
        contactHeadline: fields.text({ label: "Contact headline", multiline: true }),
        links: fields.array(link, { label: "Profile links", itemLabel: (p) => p.fields.label.value || "Link" }),
        spec: fields.array(
          fields.object({
            key: fields.text({ label: "Label" }),
            value: fields.text({ label: "Value" }),
          }),
          { label: "At a glance panel", itemLabel: (p) => p.fields.key.value || "Row" },
        ),
      },
    }),

    about: singleton({
      label: "About page",
      path: "content/settings/about",
      format: { data: "json" },
      schema: {
        photo: fields.image({
          label: "Your photo",
          description: "A portrait works best (4:5). Until you add one, a placeholder frame shows.",
          directory: "public/images",
          publicPath: "/images/",
        }),
        photoAlt: fields.text({ label: "Photo description", description: "For screen readers, e.g. Portrait of Aditi Rao" }),
        intro: fields.text({ label: "Introduction", multiline: true }),
        paragraphs: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
          label: "Background paragraphs",
          itemLabel: (p) => p.value.slice(0, 60) || "Paragraph",
        }),
        now: fields.array(fields.text({ label: "Item" }), { label: "Now", itemLabel: (p) => p.value || "Item" }),
      },
    }),

    research: singleton({
      label: "Research interests and reading",
      path: "content/settings/research",
      format: { data: "json" },
      schema: {
        interests: fields.array(
          fields.object({
            glyph: fields.select({ label: "Glyph", options: glyphOptions, defaultValue: "compbio" }),
            name: fields.text({ label: "Field" }),
            text: fields.text({ label: "What draws you in", multiline: true }),
          }),
          { label: "Fields you are exploring", itemLabel: (p) => p.fields.name.value || "Field" },
        ),
        learning: fields.array(
          fields.object({
            topic: fields.text({ label: "Topic" }),
            detail: fields.text({ label: "Detail" }),
            progress: fields.integer({ label: "Progress (0 to 100)", defaultValue: 50, validation: { min: 0, max: 100 } }),
          }),
          { label: "Currently learning", itemLabel: (p) => p.fields.topic.value || "Topic" },
        ),
        readingList: fields.array(
          fields.object({
            area: fields.select({ label: "Field", options: glyphOptions, defaultValue: "compbio" }),
            title: fields.text({ label: "Title" }),
            authors: fields.text({ label: "Authors" }),
            venue: fields.text({ label: "Venue" }),
            year: fields.text({ label: "Year" }),
            why: fields.text({ label: "Why it mattered to you", multiline: true }),
            href: fields.text({ label: "Link" }),
          }),
          { label: "Reading list", itemLabel: (p) => p.fields.title.value || "Paper" },
        ),
        publications: fields.array(
          fields.object({
            title: fields.text({ label: "Title" }),
            authors: fields.text({ label: "Authors", description: "Write your name as initial and surname (e.g. A. Rao) so it is underlined" }),
            venue: fields.text({ label: "Venue" }),
            year: fields.text({ label: "Year" }),
            links: fields.array(link, { label: "Links", itemLabel: (p) => p.fields.label.value || "Link" }),
          }),
          {
            label: "Your publications",
            description: "Leave empty until you have one. The Publications section appears on its own once this has an entry.",
            itemLabel: (p) => p.fields.title.value || "Paper",
          },
        ),
      },
    }),

    cv: singleton({
      label: "CV, experience and toolkit",
      path: "content/settings/cv",
      format: { data: "json" },
      schema: {
        updated: fields.text({ label: "Last updated", description: "e.g. December 2026" }),
        experience: fields.array(
          fields.object({
            years: fields.text({ label: "Years", description: "e.g. 2025 – now" }),
            role: fields.text({ label: "Role or degree" }),
            org: fields.text({ label: "Organisation" }),
          }),
          { label: "Experience and education", itemLabel: (p) => `${p.fields.role.value}, ${p.fields.org.value}` },
        ),
        toolkit: fields.array(
          fields.object({
            group: fields.text({ label: "Group" }),
            items: fields.text({ label: "Tools", description: "Comma-separated" }),
          }),
          { label: "Toolkit", itemLabel: (p) => p.fields.group.value || "Group" },
        ),
        awards: fields.array(
          fields.object({ year: fields.text({ label: "Year" }), title: fields.text({ label: "Award" }) }),
          { label: "Awards", itemLabel: (p) => p.fields.title.value || "Award" },
        ),
        certifications: fields.array(
          fields.object({ year: fields.text({ label: "When" }), title: fields.text({ label: "Certificate" }) }),
          { label: "Certifications", itemLabel: (p) => p.fields.title.value || "Certificate" },
        ),
        activities: fields.array(fields.text({ label: "Activity" }), {
          label: "Activities",
          itemLabel: (p) => p.value || "Activity",
        }),
      },
    }),
  },

  collections: {
    projects: collection({
      label: "Projects",
      path: "content/projects/*",
      slugField: "title",
      format: { data: "json" },
      columns: ["number", "year"],
      schema: {
        title: fields.slug({ name: { label: "Title" }, slug: { label: "URL", description: "The project's address: /work/<this>" } }),
        number: fields.text({ label: "Number", description: "e.g. P.04. Projects are listed highest number first." }),
        kind: fields.select({
          label: "Type",
          options: [
            { label: "Independent research", value: "Independent research" },
            { label: "Internship", value: "Internship" },
            { label: "Learning project", value: "Learning project" },
            { label: "Side project", value: "Side project" },
            { label: "Engineering", value: "Engineering" },
          ],
          defaultValue: "Learning project",
        }),
        year: fields.text({ label: "Year" }),
        featured: fields.checkbox({
          label: "Feature on the homepage",
          description: "Shown large under Selected work, with Fig. 2 and Fig. 3. Tick one project only.",
        }),
        summary: fields.text({ label: "Summary", multiline: true }),
        result: fields.text({ label: "Result", description: "One line, shown in the project list" }),
        stack: fields.text({ label: "Built with" }),
        links: fields.array(link, { label: "Links", description: "A case-study link is added automatically", itemLabel: (p) => p.fields.label.value || "Link" }),
        started: fields.text({ label: "Started (featured only)", description: "e.g. Since March 2026" }),
        status: fields.text({ label: "Status (featured only)", description: "e.g. Ongoing" }),
        highlights: fields.array(
          fields.object({ value: fields.text({ label: "Number" }), label: fields.text({ label: "What it measures" }) }),
          { label: "Headline numbers (featured only)", itemLabel: (p) => p.fields.value.value || "Number" },
        ),
        figure: fields.select({
          label: "Figures (featured only)",
          description: "Figures are drawn by code, so each one belongs to a specific project",
          options: [
            { label: "None", value: "none" },
            { label: "Gray–Scott pattern and inverse-design pipeline (GrayDiff)", value: "gray-scott" },
          ],
          defaultValue: "none",
        }),
        figureCaption: fields.text({ label: "Fig. 2 caption (featured only)", multiline: true }),
        caseStudy: fields.object(
          {
            role: fields.text({ label: "Your role" }),
            duration: fields.text({ label: "When" }),
            problem: fields.text({ label: "The problem", multiline: true }),
            approach: fields.array(fields.text({ label: "Step", multiline: true }), {
              label: "Approach",
              itemLabel: (p) => p.value.slice(0, 60) || "Step",
            }),
            outcome: fields.text({ label: "Outcome", multiline: true }),
            learned: fields.text({ label: "What I learned", multiline: true, description: "Optional: hidden when empty" }),
            next: fields.text({ label: "What's next", multiline: true, description: "Optional: hidden when empty" }),
          },
          { label: "Case study" },
        ),
      },
    }),

    timeline: collection({
      label: "Timeline",
      path: "content/timeline/*",
      slugField: "title",
      format: { data: "json" },
      columns: ["start", "kind"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        kind: fields.select({
          label: "Type",
          options: [
            { label: "Work", value: "Work" },
            { label: "Research", value: "Research" },
            { label: "Education", value: "Education" },
            { label: "Milestone", value: "Milestone" },
          ],
          defaultValue: "Work",
        }),
        start: fields.text({
          label: "Start",
          description: "Year and month, e.g. 2025-07. The timeline is sorted by this.",
          validation: { pattern: { regex: /^\d{4}-\d{2}$/, message: "Use YYYY-MM, e.g. 2025-07" } },
        }),
        end: fields.text({ label: "End", description: "YYYY-MM, or now. Leave empty for a one-off moment." }),
        org: fields.text({ label: "Organisation" }),
        location: fields.text({ label: "Location" }),
        description: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
          label: "Description",
          itemLabel: (p) => p.value.slice(0, 60) || "Paragraph",
        }),
        images: fields.array(
          fields.object({
            image: fields.image({ label: "Photo", directory: "public/images/timeline", publicPath: "/images/timeline/" }),
            alt: fields.text({ label: "Description", description: "For screen readers" }),
            caption: fields.text({ label: "Caption" }),
          }),
          { label: "Photos", itemLabel: (p) => p.fields.caption.value || p.fields.alt.value || "Photo" },
        ),
        links: fields.array(link, { label: "Links", itemLabel: (p) => p.fields.label.value || "Link" }),
      },
    }),

    notes: collection({
      label: "Notes",
      path: "content/notes/*",
      slugField: "title",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        date: fields.date({ label: "Date", validation: { isRequired: true } }),
        summary: fields.text({ label: "Summary", multiline: true }),
        pull: fields.text({
          label: "Margin equation (optional)",
          description: "LaTeX shown beside the note on the homepage, without $ signs",
        }),
        pullCaption: fields.text({ label: "Margin equation caption", description: "One short line under the equation" }),
        content: fields.markdoc({
          label: "Note",
          description: "Write maths as $x$ inline or $$ ... $$ on its own lines.",
          options: {
            // Tables would be saved in Markdoc-only syntax, which notes do not render.
            table: false,
            image: { directory: "public/images/notes", publicPath: "/images/notes/" },
          },
        }),
      },
    }),
  },
});
