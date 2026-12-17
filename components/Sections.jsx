const STATEMENT =
  "I am Hasnain Tahir, a MERN stack developer crafting meaningful web experiences through clean code, thoughtful design and smooth motion that makes technology feel human.";

export function About() {
  return (
    <section className="about dark-section" id="about">
      <div className="hairline"><span>+</span><span>+</span><span>+</span></div>
      <p className="mono-label muted">( About me )</p>
      <h2 className="statement">
        {STATEMENT.split(" ").map((w, i) => (
          <span key={i} className="scrub-word">{w} </span>
        ))}
      </h2>
      <div className="about-grid">
        <div className="portrait-wrap reveal">
          <img src="/images/hasnain.svg" alt="Hasnain Tahir" />
          <span className="portrait-tag">Hasnain Tahir — MERN Developer</span>
        </div>
        <div className="about-text reveal">
          <p>My mission is simple: turn ideas into fast, beautiful and useful products. From the first sketch to the final deploy, I care about every pixel and every line of code.</p>
          <p>I work with React and Next.js on the frontend, Node.js and Express on the backend, and MongoDB for data — one complete stack, one standard of quality.</p>
          <a className="mono-link" href="https://github.com/hasnain-0707" target="_blank" rel="noreferrer">See my GitHub <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const words = ["React", "Next.js", "Node.js", "MongoDB", "Express", "JavaScript"];
  const row = [...words, ...words];
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i} className={i % 2 ? "outline-word" : ""}>{w}<em>+</em></span>
        ))}
      </div>
    </div>
  );
}

const STATS = [
  { n: 8, suffix: "", label: "Public GitHub repositories", dark: true },
  { n: 3, suffix: "", label: "Featured projects in this portfolio" },
  { n: 5, suffix: "+", label: "Core technologies — MERN + Next.js", dark: true },
  { n: 100, suffix: "%", label: "Responsive — mobile to desktop" },
];

export function Stats() {
  return (
    <section className="stats light-section">
      <p className="mono-label muted-dark">( Snapshot )</p>
      <h2 className="section-title reveal">A snapshot of my<br />work and stack.</h2>
      <div className="stat-grid">
        {STATS.map((s, i) => (
          <article key={s.label} className={`stat-card reveal ${s.dark ? "dark-card" : ""}`} style={{ "--offset": i % 2 ? "56px" : "0px" }}>
            <div className="stat-num"><span className="count" data-count={s.n}>0</span>{s.suffix}</div>
            <p>{s.label}</p>
          </article>
        ))}
      </div>
      <div className="tech-marquee" aria-hidden="true">
        <div className="tech-track">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["React", "Next.js", "Node.js", "Express", "MongoDB", "JavaScript", "GSAP", "GitHub"].map((t) => (
              <span key={`${k}-${t}`}>{t}</span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
