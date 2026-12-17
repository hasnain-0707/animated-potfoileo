"use client";
import Header from "./Header";
import Hero from "./Hero";
import { About, Marquee, Stats } from "./Sections";
import Projects from "./Projects";
import Services, { Concepts } from "./Services";
import Footer from "./Footer";
import Process from "./Process";
import useScrollAnimations from "@/hooks/useScrollAnimations";

export default function Portfolio() {
  useScrollAnimations();
  return (
    <>
      <div className="preloader" aria-hidden="true">
        <span>HASNAIN<sup>®</sup></span>
        <div className="preloader-bar"><i /></div>
        <span className="preloader-count">0%</span>
      </div>
      <Header />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Stats />
        <Projects />
        <Services />
        <Concepts />
        <Process />
      </main>
      <Footer />
    </>
  );
}
