import Link from "next/link";
import ProjectRows from "./ProjectRows";
import { getSite } from "@/lib/site";

// The rest of the work, under the featured project.
export default async function WorkIndex() {
  const { projects } = await getSite();
  return (
    <section aria-label="More projects" className="page-width">
      <div className="pb-24 lg:pb-32">
        <div className="mb-6 flex items-baseline justify-between gap-6">
          <h2 className="text-[0.9375rem] text-graphite">More projects, newest first. Open one for the details.</h2>
        </div>
        <ProjectRows projects={projects} collapsible />
        <Link href="/work" className="link mt-8 inline-block text-[0.9375rem]">
          All projects
        </Link>
      </div>
    </section>
  );
}
