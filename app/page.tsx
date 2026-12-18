import Masthead from "@/components/Masthead";
import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import WorkIndex from "@/components/WorkIndex";
import Research from "@/components/Research";
import Experience from "@/components/Experience";
import Contents from "@/components/Contents";
import ScrollRail from "@/components/ScrollRail";
import PlateBreak from "@/components/PlateBreak";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import type { Metadata } from "next";
import { getSite } from "@/lib/site";
import { personAndSite } from "@/lib/structured-data";
import { plates } from "@/lib/credits";

// The home page's title says what you do as well as who you are, for people
// who search for the work rather than the name.
export async function generateMetadata(): Promise<Metadata> {
  const { person } = await getSite();
  return {
    title: { absolute: `${person.firstName} ${person.lastName} · Software engineer and ML researcher` },
    alternates: { canonical: "/" },
  };
}

export default async function Home() {
  return (
    <>
      <JsonLd data={await personAndSite()} />
      <Masthead />
      <main id="main">
        <Hero />
        <FeaturedWork />
        <WorkIndex />
        <Research />
        <Experience />
        <PlateBreak plate={plates.snowMap} flip />
        <Contents />
        <Contact />
      </main>
      <Footer />
      <ScrollRail />
    </>
  );
}
