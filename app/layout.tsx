import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { firstSentence, getSite, nav, siteUrl } from "@/lib/site";
import { RevealObserver } from "@/components/Motion";
import SiteLoader, { startLoading } from "@/components/SiteLoader";
import NavigationSkeleton from "@/components/Skeleton";
import ThemeToggle from "@/components/ThemeToggle";
import QuickMenu from "@/components/QuickMenu";

// Sets the theme before the first paint: the saved choice, or else the device's.
const setTheme = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

export async function generateMetadata(): Promise<Metadata> {
  const { person } = await getSite();
  const name = `${person.firstName} ${person.lastName}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: name, template: `%s · ${name}` },
    description: `${person.role}. ${firstSentence(person.statement)}`,
    // Shared by every page. Each page's title and description fill in the
    // preview's title and text; the image is app/opengraph-image.tsx.
    openGraph: { type: "website", siteName: name, locale: "en_IN" },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { person } = await getSite();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks that scripts run, so reveal animations may start hidden; then
            the theme and the first-visit loader, all before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js");${setTheme};${startLoading}` }} />
      </head>
      <body>
        <SiteLoader />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-3 focus:py-2">
          Skip to content
        </a>
        {children}
        <NavigationSkeleton />
        <ThemeToggle />
        <QuickMenu items={nav} email={person.email} />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
