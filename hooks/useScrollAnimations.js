"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function useScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({ duration: 1.25, smoothWheel: !reduced });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Anchor links through Lenis so pinned sections land correctly.
    const onAnchor = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href"));
      if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: 0 }); }
    };
    document.addEventListener("click", onAnchor);

    const ctx = gsap.context(() => {
      // Preloader + hero intro
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .to(".preloader-bar i", { scaleX: 1, duration: reduced ? 0 : 0.9, ease: "power2.inOut" })
        .to(".preloader", { yPercent: -100, duration: reduced ? 0 : 0.8, ease: "power4.inOut" }, "+=0.1")
        .from(".hero-line > span", { yPercent: 115, duration: 1.1, stagger: 0.12 }, "-=0.35")
        .from(".hero-in", { y: 26, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.6")
        .from(".orbit-object", { opacity: 0, scale: 0.85, duration: 1.2 }, "-=0.8")
        .set(".preloader", { display: "none" });

      if (reduced) return;

      // Hero scroll-out: type leaves, object stays + rotates (pinned feel)
      gsap.to(".hero-copy", {
        yPercent: -18, opacity: 0.15, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".orbit-object", {
        rotate: 55, yPercent: 22, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "+=120%", scrub: true },
      });
      gsap.to(".hero-side, .scroll-hint", {
        opacity: 0, y: -30, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "45% top", scrub: true },
      });

      // About: word-by-word brightening scrub
      gsap.to(".scrub-word", {
        color: "#ededea", stagger: 0.06, ease: "none",
        scrollTrigger: { trigger: ".statement", start: "top 82%", end: "bottom 38%", scrub: true },
      });

      // Generic reveals
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 56, opacity: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // Marquee: scroll-linked horizontal drift
      gsap.fromTo(".marquee-track", { xPercent: 0 }, {
        xPercent: -38, ease: "none",
        scrollTrigger: { trigger: ".marquee-band", start: "top bottom", end: "bottom top", scrub: true },
      });

      // Counters roll up
      gsap.utils.toArray(".count").forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.6, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
          onUpdate: () => { el.textContent = Math.round(obj.v); },
        });
      });

      // Projects: pinned horizontal gallery
      const track = document.querySelector(".projects-track");
      const getAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
      gsap.to(track, {
        x: () => -getAmount(), ease: "none",
        scrollTrigger: {
          trigger: ".projects", start: "top top",
          end: () => `+=${getAmount() + window.innerHeight * 0.4}`,
          pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        },
      });
      gsap.utils.toArray(".project-img img").forEach((img) => {
        gsap.fromTo(img, { scale: 1.07 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: ".projects", start: "top top", end: () => `+=${getAmount()}`, scrub: true },
        });
      });

      // Services: pinned, background morphs white -> black, words scatter, panels slide in
      const svc = gsap.timeline({
        scrollTrigger: { trigger: ".services", start: "top top", end: "+=200%", pin: true, scrub: 1, anticipatePin: 1 },
      });
      svc.from(".service-word", { yPercent: 45, opacity: 0, stagger: 0.22, duration: 0.8, ease: "power3.out" })
        .to({}, { duration: 0.5 })
        .to(".services", { backgroundColor: "#0a0a0a", color: "#ededea", duration: 1.2 })
        .to(".service-word i", {
          x: () => gsap.utils.random(-170, 170),
          y: () => gsap.utils.random(-110, 110),
          rotate: () => gsap.utils.random(-26, 26),
          opacity: 0, stagger: 0.015, duration: 1, ease: "power2.in",
        }, "<0.25")
        .fromTo(".service-panel",
          { x: (i) => (i % 2 ? 140 : -140), opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.45, duration: 1, ease: "power3.out" }, "-=0.4")
        .to({}, { duration: 0.6 });

      // Concepts: opposing words + arc cards settle flat
      gsap.fromTo(".concept-left", { xPercent: -14 }, {
        xPercent: 4, ease: "none",
        scrollTrigger: { trigger: ".concepts", start: "top bottom", end: "center center", scrub: true },
      });
      gsap.fromTo(".concept-right", { xPercent: 14 }, {
        xPercent: -4, ease: "none",
        scrollTrigger: { trigger: ".concepts", start: "top bottom", end: "center center", scrub: true },
      });
      gsap.from(".arc-card", {
        y: 140, rotate: 0, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".arc-row", start: "top 90%" },
      });

      // Footer reveal
      gsap.from(".footer-title .reveal-line", {
        yPercent: 110, duration: 1.1, stagger: 0.14, ease: "power4.out",
        scrollTrigger: { trigger: ".footer", start: "top 72%" },
      });
      gsap.fromTo(".giant-wordmark", { yPercent: 34, opacity: 0.25 }, {
        yPercent: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true },
      });
    });

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(refresh);
      document.removeEventListener("click", onAnchor);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
}
