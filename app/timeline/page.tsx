import type { Metadata } from "next";
import { PageHeader, PageShell } from "@/components/PageHeader";
import TimelineList from "@/components/TimelineList";
import { getSite, publicFileExists } from "@/lib/site";

const intro =
  "The path so far, newest first: where I have worked, what I have studied and the research I have started along the way.";

export const metadata: Metadata = { title: "Timeline", description: intro, alternates: { canonical: "/timeline" } };

export default async function TimelinePage() {
  const { timeline } = await getSite();
  // Check each photo at build time, so missing ones render as placeholders.
  const entries = timeline.map((e) => ({
    ...e,
    images: e.images.map((img) => ({ ...img, exists: publicFileExists(img.src) })),
  }));

  const first = Math.min(...timeline.map((e) => Number(e.start.slice(0, 4))));
  return (
    <PageShell>
      <PageHeader
        eyebrow="Work, research and milestones"
        title="Timeline"
        intro={intro}
        aside={
          <p>
            {entries.length} entries, from {first} to now: Chennai and Vellore.
          </p>
        }
      />
      <TimelineList entries={entries} />
    </PageShell>
  );
}
