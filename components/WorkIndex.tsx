import Link from "next/link";
import MoreProjects from "./MoreProjects";
import ProjectRows from "./ProjectRows";
import { getSite } from "@/lib/site";

const SHOWN = 2;

// Below the featured project: the two most recent projects in full, then
// the rest folded under an oxblood bar that opens them in place.
export default async function WorkIndex() {
  const { projects } = await getSite();
  const recent = projects.slice(0, SHOWN);
  const rest = projects.slice(SHOWN);
  return (
    <section aria-labelledby="recent-title" className="page-width">
      <div className="pb-24 lg:pb-32">
        <h2 id="recent-title" className="mb-6 text-[0.9375rem] text-graphite">
          Recent projects
        </h2>
        <ProjectRows projects={recent} />
        {rest.length > 0 && (
          <MoreProjects count={rest.length}>
            <ProjectRows projects={rest} continues />
            <Link href="/work" className="link mt-8 inline-block text-[0.9375rem]">
              All projects, with case studies
            </Link>
          </MoreProjects>
        )}
      </div>
    </section>
  );
}
