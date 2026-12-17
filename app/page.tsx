import Masthead from "@/components/Masthead";
import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import WorkIndex from "@/components/WorkIndex";
import Research from "@/components/Research";
import Experience from "@/components/Experience";
import Contents from "@/components/Contents";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollRail from "@/components/ScrollRail";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Masthead />
      <main id="main">
        <Hero />
        <FeaturedWork />
        <WorkIndex />
        <Research />
        <Experience />
        <Contents />
        <Contact />
      </main>
      <Footer />
      <ScrollRail />
    </>
  );
}
