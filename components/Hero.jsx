"use client";
import { useEffect, useState } from "react";

const WORDS = ["Developer", "Creator", "Builder", "Designer"];

export default function Hero() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);
  const word = WORDS[index];

  return (
    <section className="hero" id="home">
      <div className="hero-lines" aria-hidden="true" />
      <div className="orbit-object" aria-hidden="true">
        <div className="orbit-ring r1" /><div className="orbit-ring r2" /><div className="orbit-ring r3" />
        <div className="core"><span>H</span><i className="ember" /></div>
        {Array.from({ length: 14 }).map((_, i) => (
          <i key={i} className="particle" style={{ "--x": `${(i * 37) % 100}%`, "--y": `${(i * 53) % 100}%`, "--d": `${i * 0.35}s` }} />
        ))}
      </div>

      <div className="hero-copy">
        <p className="mono-label hero-in">● Available for web projects</p>
        <h1>
          <span className="hero-line"><span>MERN Stack</span></span>
          <span className="hero-line">
            <span key={word} className="cycle-word" aria-label={word}>
              {word.split("").map((ch, i) => (
                <span key={i} style={{ animationDelay: `${i * 45}ms` }}>{ch}</span>
              ))}
            </span>
          </span>
        </h1>
        <div className="hero-links hero-in">
          <a href="#work">View my work <span>→</span></a>
          <a href="#about">More about me <span>→</span></a>
        </div>
      </div>

      <div className="hero-side hero-in">
        <div className="info-card">
          <div>◎<br />Pakistan</div>
          <div>React · Next.js<br />Node · MongoDB</div>
        </div>
        <p>I build fast websites and web apps with clean code, smooth animation and a design people remember.</p>
      </div>

      <a className="scroll-hint" href="#about"><span className="scroll-circle">↓</span> Scroll to explore</a>
    </section>
  );
}
