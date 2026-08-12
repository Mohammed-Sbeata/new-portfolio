import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { FeaturedWork } from "@/components/FeaturedWork";
import { ProjectArchive } from "@/components/ProjectArchive";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Craft } from "@/components/Craft";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative flex-1">
      <Header />
      <Hero />
      <Marquee />
      <FeaturedWork />
      <ProjectArchive />
      <Experience />
      <Education />
      <Certifications />
      <Craft />
      <Contact />
      <Footer />
    </main>
  );
}
