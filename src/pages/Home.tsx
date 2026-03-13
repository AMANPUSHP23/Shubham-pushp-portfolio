import Navbar from "@/components/Navbar";
import SocialSidebar from "@/components/SocialSidebar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Certifications from "@/components/sections/Certifications";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import ChemFact from "@/components/ChemFact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/30">
      <Navbar />
      <SocialSidebar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Stats />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>
      <ChemFact />
      <Footer />
      <BackToTop />
    </div>
  );
}
