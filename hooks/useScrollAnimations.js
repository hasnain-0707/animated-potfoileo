"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/* Scroll choreography, stage by stage (all scrubbed, all reverse on scroll up):
   1 Preloader counter -> curtain lifts, hero lines mask-reveal
   2 Hero PINNED: type exits up, 3D object glides to centre + spins (Three.js)
   3 About statement words brighten one by one
   4 Infinite marquee + scroll-velocity skew; light sheet slides over it
   5 Stats cards stagger in, numbers count up
   6 Projects PINNED horizontal gallery + progress bar + image parallax
   7 Services PINNED: words in, bg white->black, letters scatter, stone grows,
     panels slide in around it
   8 BUILD/SHIP opposing words, image arc (rotateY) settles into a flat row
   9 Process PINNED: scrolling advances the active step, panels cross-fade
  10 Footer blinds wipe, giant line wordmark rises */
export default function useScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.__heroScroll = 0;

    const lenis = new Lenis({ duration: 1.45, smoothWheel: !reduced, wheelMultiplier: 0.95 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onAnchor = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href"));
      if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: 0 }); }
    };
    document.addEventListener("click", onAnchor);

    const ctx = gsap.context(() => {
      /* 1 — Preloader with counter */
      const counter = { v: 0 };
      const countEl = document.querySelector(".preloader-count");
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .to(counter, {
          v: 100, duration: reduced ? 0 : 1.05, ease: "power2.inOut",
          onUpdate: () => { if (countEl) countEl.textContent = `${Math.round(counter.v)}%`; },
        }, 0)
        .to(".preloader-bar i", { scaleX: 1, duration: reduced ? 0 : 1.05, ease: "power2.inOut" }, 0)
        .to(".preloader", { yPercent: -100, duration: reduced ? 0 : 0.85, ease: "power4.inOut" }, "+=0.12")
        .from(".hero-line > span", { yPercent: 118, duration: 1.15, stagger: 0.13 }, "-=0.4")
        .from(".hero-in", { y: 28, opacity: 0, duration: 0.85, stagger: 0.1 }, "-=0.65")
        .from(".orbit-object", { opacity: 0, scale: 0.82, duration: 1.3 }, "-=0.9")
        .set(".preloader", { display: "none" });

      if (reduced) return;

      /* 2 — Hero pinned: type leaves, 3D object takes centre stage */
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero", start: "top top", end: "+=115%",
          pin: true, scrub: 1, anticipatePin: 1,
          onUpdate: (self) => { window.__heroScroll = self.progress; },
        },
      });
      heroTl
        .to(".hero-side, .scroll-hint", { opacity: 0, y: -36, duration: 0.35, ease: "none" }, 0)
        .to(".hero-copy", { yPercent: -42, opacity: 0, filter: "blur(6px)", duration: 0.7, ease: "none" }, 0)
        .to(".orbit-object", { xPercent: -52, scale: 1.18, duration: 1, ease: "none" }, 0)
        .to(".hero-lines", { opacity: 0.3, duration: 1, ease: "none" }, 0);

      /* 3 — About word scrub */
      gsap.to(".scrub-word", {
        color: "#ededea", stagger: 0.06, ease: "none",
        scrollTrigger: { trigger: ".statement", start: "top 82%", end: "bottom 36%", scrub: true },
      });
      gsap.fromTo(".portrait-wrap img", { scale: 1.16 }, {
        scale: 1, ease: "none",
        scrollTrigger: { trigger: ".portrait-wrap", start: "top bottom", end: "bottom top", scrub: true },
      });

      /* Generic reveals + heading mask rise */
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 60, opacity: 0, duration: 1.05, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      /* 4 — Marquee velocity skew (continuous run is CSS) */
      const skewSetter = gsap.quickTo(".marquee-track", "skewX", { duration: 0.5, ease: "power3" });
      ScrollTrigger.create({
        trigger: ".marquee-band", start: "top bottom", end: "bottom top",
        onUpdate: (self) => skewSetter(gsap.utils.clamp(-7, 7, self.getVelocity() / -320)),
        onLeave: () => skewSetter(0), onLeaveBack: () => skewSetter(0),
      });

      /* 5 — Stats */
      gsap.from(".stat-card", {
        y: 90, rotate: (i) => (i % 2 ? 2.5 : -2.5), opacity: 0, stagger: 0.13,
        duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".stat-grid", start: "top 86%" },
      });
      gsap.utils.toArray(".count").forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.7, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
          onUpdate: () => { el.textContent = Math.round(obj.v); },
        });
      });

      /* 6 — Projects pinned horizontal gallery */
      const track = document.querySelector(".projects-track");
      const getAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
      const projTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".projects", start: "top top",
          end: () => `+=${getAmount() + window.innerHeight * 0.45}`,
          pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        },
      });
      projTl
        .to(track, { x: () => -getAmount(), ease: "none", duration: 1 }, 0)
        .to(".projects-head", { xPercent: -6, opacity: 0.35, ease: "none", duration: 1 }, 0)
        .fromTo(".projects-progress i", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
      gsap.utils.toArray(".project-img img").forEach((img) => {
        gsap.fromTo(img, { scale: 1.14, xPercent: -3 }, {
          scale: 1.02, xPercent: 3, ease: "none",
          scrollTrigger: { trigger: ".projects", start: "top top", end: () => `+=${getAmount()}`, scrub: true },
        });
      });

      /* 7 — Services pinned morph + scatter + stone + panels */
      const svc = gsap.timeline({
        scrollTrigger: { trigger: ".services", start: "top top", end: "+=230%", pin: true, scrub: 1, anticipatePin: 1 },
      });
      svc.from(".service-word", { yPercent: 55, opacity: 0, stagger: 0.24, duration: 0.85, ease: "power3.out" })
        .to({}, { duration: 0.45 })
        .to(".services", { backgroundColor: "#0a0a0a", color: "#ededea", duration: 1.25 })
        .fromTo(".stone", { opacity: 0, scale: 0.55, rotate: -8 },
          { opacity: 1, scale: 1, rotate: 0, duration: 1.25, ease: "power2.out" }, "<")
        .to(".service-word i", {
          x: () => gsap.utils.random(-240, 240),
          y: () => gsap.utils.random(-170, 170),
          rotate: () => gsap.utils.random(-42, 42),
          rotationX: () => gsap.utils.random(-90, 90),
          opacity: 0, stagger: 0.016, duration: 1.1, ease: "power2.in",
        }, "<0.3")
        .fromTo(".service-panel",
          { x: (i) => (i % 2 ? 170 : -170), opacity: 0, rotate: (i) => (i % 2 ? 2 : -2) },
          { x: 0, opacity: 1, rotate: 0, stagger: 0.45, duration: 1, ease: "power3.out" }, "-=0.35")
        .to(".stone", { scale: 0.92, opacity: 0.55, duration: 0.8 }, "<")
        .to({}, { duration: 0.55 });

      /* 8 — Concepts opposing words + image arc settling flat */
      gsap.fromTo(".concept-left", { xPercent: -16 }, {
        xPercent: 5, ease: "none",
        scrollTrigger: { trigger: ".concepts", start: "top bottom", end: "center center", scrub: true },
      });
      gsap.fromTo(".concept-right", { xPercent: 16 }, {
        xPercent: -5, ease: "none",
        scrollTrigger: { trigger: ".concepts", start: "top bottom", end: "center center", scrub: true },
      });
      gsap.utils.toArray(".arc-card").forEach((card, i) => {
        const off = i - 2;
        gsap.fromTo(card,
          { rotationY: off * -34, y: Math.abs(off) * 64, scale: 1 - Math.abs(off) * 0.09, opacity: 0.55 },
          {
            rotationY: 0, y: 0, scale: 1, opacity: 1, ease: "none",
            scrollTrigger: { trigger: ".arc-row", start: "top 96%", end: "top 42%", scrub: true },
          });
      });

      /* 9 — Process pinned step slider */
      const items = gsap.utils.toArray(".process-item");
      const panels = gsap.utils.toArray(".process-panel");
      const setActive = (idx) => {
        items.forEach((el, i) => el.classList.toggle("active", i === idx));
      };
      const procTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".process", start: "top top", end: "+=220%",
          pin: true, scrub: 1, anticipatePin: 1,
          onUpdate: (self) => setActive(Math.min(3, Math.floor(self.progress * 4))),
        },
      });
      panels.forEach((panel, i) => {
        if (i === 0) { procTl.to({}, { duration: 0.7 }); return; }
        procTl
          .to(panels[i - 1], { opacity: 0, y: -46, filter: "blur(5px)", duration: 0.45, ease: "power2.in" })
          .fromTo(panel, { opacity: 0, y: 56, filter: "blur(5px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "power3.out" })
          .to({}, { duration: 0.7 });
      });
      procTl.fromTo(".process-progress i", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: procTl.duration() }, 0);

      /* 10 — Footer blinds wipe + wordmark */
      gsap.fromTo(".blinds i", { scaleY: 1 }, {
        scaleY: 0, stagger: 0.07, ease: "none",
        scrollTrigger: { trigger: ".footer", start: "top bottom", end: "top 18%", scrub: true },
      });
      gsap.from(".footer-title .reveal-line", {
        yPercent: 112, opacity: 0, duration: 1.1, stagger: 0.14, ease: "power4.out",
        scrollTrigger: { trigger: ".footer", start: "top 66%" },
      });
      gsap.fromTo(".giant-wordmark", { yPercent: 36, opacity: 0.2 }, {
        yPercent: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true },
      });
    });

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => {
      clearTimeout(refresh);
      document.removeEventListener("click", onAnchor);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      window.__heroScroll = 0;
    };
  }, []);
}
