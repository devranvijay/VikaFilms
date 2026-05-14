import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Reel from "@/components/sections/Reel";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Marquee from "@/components/ui/Marquee";
import PageTransition from "@/components/ui/PageTransition";
import FloatingContact from "@/components/ui/FloatingContact";

export default function Home() {
  return (
    <>
      <PageTransition />
      <Navbar />
      <FloatingContact />

      <main className="flex min-h-screen flex-col w-full">
        <Hero />
        <Portfolio />
        <Marquee />
        <Services />
        <About />
        <Reel />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
