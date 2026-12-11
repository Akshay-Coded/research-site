import Link from "next/link";
import { PageHeader, PageShell } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Error 404"
        title="Off the map"
        intro="This page does not exist, or it has moved. The links below cover everything on the site."
      />
      <nav aria-label="Site pages" className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-10">
        <ul className="flex flex-wrap gap-x-8 gap-y-3 border-t border-ink pt-6 text-[1.0625rem]">
          {[
            ["Home", "/"],
            ["Work", "/work"],
            ["Research", "/research"],
            ["Writing", "/notes"],
            ["Timeline", "/timeline"],
            ["About", "/about"],
            ["CV", "/cv"],
          ].map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="link">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageShell>
  );
}
