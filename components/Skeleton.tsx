"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Placeholders shown while the next page is on its way. Every page is static
// and usually fetched before its link is pressed, so these appear only on a
// slow connection: they wait 150ms before fading in. They sit over the old
// page rather than in loading.tsx files, because a loading.tsx would put the
// placeholder in the static HTML and hide the real content until scripts run.

const GIVE_UP = 15000; // ms; uncovers the old page if a navigation never ends

export default function NavigationSkeleton() {
  const pathname = usePathname();
  // Where the reader is going, and from where; done once the path changes.
  const [trip, setTrip] = useState<{ from: string; to: string } | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const clear = () => {
      clearTimeout(timer);
      setTrip(null);
    };
    // On window, so it runs after next/link, which prevents the default of
    // exactly those clicks it turns into an in-page navigation.
    const onClick = (e: MouseEvent) => {
      if (!e.defaultPrevented || !(e.target instanceof Element)) return;
      const link = e.target.closest("a");
      if (!link || link.origin !== location.origin) return;
      clear();
      if (link.pathname === location.pathname) return;
      setTrip({ from: location.pathname, to: link.pathname });
      timer = setTimeout(clear, GIVE_UP);
    };
    window.addEventListener("click", onClick);
    window.addEventListener("popstate", clear);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", onClick);
      window.removeEventListener("popstate", clear);
    };
  }, [pathname]);

  if (!trip || trip.from !== pathname) return null;
  return (
    <div className="skeleton-page">
      <p role="status" className="sr-only">
        Loading page
      </p>
      <div className="page-width" aria-hidden="true">
        <div className="flex h-[85px] items-center gap-3 border-b border-rule">
          <Bone className="h-10 w-10" />
          <Bone className="h-8 w-28" />
          <Bone className="ml-auto h-3 w-20 lg:w-80" />
        </div>
        <PageSkeleton path={trip.to} />
      </div>
    </div>
  );
}

function PageSkeleton({ path }: { path: string }) {
  if (path === "/") return <HomeSkeleton />;
  if (path === "/about") return <ProfileSkeleton />;
  if (path.startsWith("/notes/")) return <ArticleSkeleton narrow />;
  if (path.startsWith("/work/") || path === "/cv") return <ArticleSkeleton />;
  return <ListSkeleton />;
}

function Bone({ className = "" }: { className?: string }) {
  return <span className={`skeleton block ${className}`} />;
}

function Header() {
  return (
    <div className="pb-14 pt-14 lg:pb-20 lg:pt-20">
      <Bone className="h-3 w-32" />
      <Bone className="mt-6 h-[clamp(2.7rem,7.2vw,5.85rem)] w-[min(34rem,80%)]" />
      <div className="mt-10 max-w-[38rem] space-y-3 lg:ml-[8.6%]">
        <Bone className="h-4" />
        <Bone className="h-4 w-3/4" />
      </div>
    </div>
  );
}

// Work, Writing, Research, Timeline: a page header, then ruled rows.
function ListSkeleton() {
  return (
    <>
      <Header />
      <div className="border-t border-rule pb-16">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="grid grid-cols-[4.5rem_1fr] gap-x-6 border-b border-rule py-8 sm:px-4">
            <Bone className="mt-2 h-3 w-10" />
            <div className="space-y-3">
              <Bone className="h-7 w-[min(24rem,90%)]" />
              <Bone className="h-4 max-w-[36rem]" />
              <Bone className="h-4 w-3/5 max-w-[22rem]" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// A note, a case study or the CV: one column of text.
function ArticleSkeleton({ narrow = false }: { narrow?: boolean }) {
  return (
    <>
      <div className={narrow ? "mx-auto max-w-[38rem]" : ""}>
        <Header />
        <div className="max-w-[38rem] space-y-10 border-t border-rule py-10">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-3">
              <Bone className="h-4" />
              <Bone className="h-4" />
              <Bone className="h-4 w-11/12" />
              <Bone className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// About: text beside the framed portrait.
function ProfileSkeleton() {
  return (
    <>
      <Header />
      <div className="grid gap-10 border-t border-rule py-10 lg:grid-cols-[1fr_22rem]">
        <div className="max-w-[38rem] space-y-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <Bone key={i} className="h-4" />
          ))}
          <Bone className="h-4 w-2/3" />
        </div>
        <Bone className="aspect-[4/5] w-full" />
      </div>
    </>
  );
}

// Home: the name, the role, then the statement beside the at-a-glance panel.
function HomeSkeleton() {
  return (
    <>
      <div className="pb-20 pt-14 lg:pt-20">
        <Bone className="ml-[6%] h-[clamp(2.3rem,11vw,9rem)] w-[min(50rem,70%)]" />
        <Bone className="mt-4 h-[clamp(2.3rem,11vw,9rem)] w-[min(62rem,90%)]" />
        <Bone className="mt-8 h-8 w-[min(26rem,75%)] lg:ml-[8.3%]" />
        <div className="mt-16 grid gap-12 lg:ml-[8.3%] lg:grid-cols-2">
          <div className="max-w-[34rem] space-y-3">
            <Bone className="h-4" />
            <Bone className="h-4" />
            <Bone className="h-4 w-3/4" />
          </div>
          <div className="max-w-[26rem] space-y-6 border border-rule p-5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Bone key={i} className="h-4" />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
