const STEPS = [
  ["Discover", "First I understand what the product is, who it is for, and what success looks like. No guesswork — clear goals, clear plan."],
  ["Design", "Layout, typography and motion design — that premium studio look that makes people stop and look twice."],
  ["Develop", "React / Next.js frontend, Node.js + Express API and MongoDB — clean code, fast loads, responsive on every screen."],
  ["Deploy", "Live on Vercel with SEO set up, plus support after launch. The site does not just get built — it keeps running."],
];

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="process-pin">
        <p className="mono-label muted-dark">( How I work )</p>
        <h2 className="section-title process-title">From idea<br />to live product.</h2>
        <div className="process-grid">
          <ol className="process-list">
            {STEPS.map(([name], i) => (
              <li key={name} className={`process-item ${i === 0 ? "active" : ""}`} data-step={i}>
                <span>0{i + 1}</span>{name}<em>→</em>
              </li>
            ))}
          </ol>
          <div className="process-panels">
            {STEPS.map(([name, desc], i) => (
              <article key={name} className="process-panel" data-step={i} style={{ opacity: i === 0 ? 1 : 0 }}>
                <span className="process-big">0{i + 1}</span>
                <h3>{name}</h3>
                <p>{desc}</p>
              </article>
            ))}
            <div className="process-progress"><i /></div>
          </div>
        </div>
        <p className="process-note">Keep scrolling — the steps advance on their own ↓</p>
      </div>
    </section>
  );
}
