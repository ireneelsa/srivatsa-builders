import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";

import Hero from "@/components/sections/Hero";
import Certifications from "@/components/sections/Certifications";
import Sectors from "@/components/sections/Sectors";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Legacy from "@/components/sections/Legacy";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import Ongoing from "@/components/sections/Ongoing";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

/* ------------------------------------------------------------------
   PAGE ORDER

   1  Hero .............. placeholder, still yours to redo. Image slab,
                          floating facts card, dark stats bar overlapping.
   2  Certifications .... RERA / CREDAI chips. Settles "is this real".
   3  Sectors ........... five verticals as an icon grid + one image
   4  FeaturedProjects .. slideshow #1 — three photos, two as text rows
   5  Legacy ............ the family, once they already believe you
   6  Process ........... six steps on a rail that fills as you scroll
   7  WhyUs ............. six reasons, tilt cards
   8  Ongoing ........... live sites, no photographs — numbers only
   9  Testimonials ...... slideshow #2, text only
   10 Contact ........... image slab + floating form card + office details

   Slabs alternate white / off-white / near-black so the white page
   always shows at the edges. Trust first, sell second.
   ------------------------------------------------------------------ */

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <TopBar />
      <Header />
      <main id="main">
        <Hero />
        <Certifications />
        <Sectors />
        <FeaturedProjects />
        <Legacy />
        <Process />
        <WhyUs />
        <Ongoing />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
