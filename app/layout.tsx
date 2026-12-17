import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { firstSentence, getSite, siteUrl } from "@/lib/site";
import { RevealObserver } from "@/components/Motion";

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks that scripts run, so reveal animations may start hidden. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-3 focus:py-2">
          Skip to content
        </a>
        {children}
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
