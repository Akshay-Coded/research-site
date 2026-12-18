import Link from "next/link";
import ProjectRows from "./ProjectRows";
import { getSite } from "@/lib/site";

// The rest of the work, under the featured project.
export default async function WorkIndex() {
  const { projects } = await getSite();
  return (
    <section aria-label="More projects" className="page-width">
      <div className="pb-24 lg:pb-32">
        <ProjectRows projects={projects} />
        <Link href="/work" className="link mt-8 inline-block text-[0.9375rem]">
          All projects
        </Link>
      </div>
    </section>
  );
}
