import { Background } from "@/components/Background";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Philosophy } from "@/components/Philosophy";
import { Process } from "@/components/Process";
import { Testimonial } from "@/components/Testimonial";
import { Pricing } from "@/components/Pricing";
import { Blog } from "@/components/Blog";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Background />
      <Header />
      <main className="relative z-10 flex-1">
        <Hero />
        <Manifesto />
        <Services />
        <About />
        <Projects />
        <Philosophy />
        <Process />
        <Testimonial />
        <Pricing />
        <Blog />
        <Faq />
        <Cta />
        <Footer />
      </main>
    </>
  );
}
