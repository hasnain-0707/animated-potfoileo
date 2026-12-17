const SERVICES = [
  ["Frontend", "React & Next.js interfaces that are fast, responsive and animated with purpose."],
  ["Backend", "Node.js & Express APIs with clean structure, auth and secure data flow."],
  ["Database", "MongoDB schemas designed for real products — flexible, fast and scalable."],
  ["UI Design", "Modern layouts, typography and motion that make a product feel premium."],
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-pin">
        <p className="mono-label services-label">( What I do )</p>
        <div className="service-words" aria-hidden="true">
          {SERVICES.map(([name]) => (
            <span key={name} className="service-word">
              {name.split("").map((ch, i) => <i key={i}>{ch === " " ? "\u00A0" : ch}</i>)}
            </span>
          ))}
        </div>
        <div className="stone" aria-hidden="true" />
        <div className="service-panels">
          {SERVICES.map(([name, desc], i) => (
            <article key={name} className={`service-panel ${i % 2 ? "right" : "left"}`}>
              <small>0{i + 1}</small>
              <h3>{name}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Concepts() {
  const cards = [
    ["/images/projects/rana-mobile.svg", "Rana Mobile"],
    ["/images/hasnain.svg", "Hasnain Tahir"],
    ["/images/projects/online-transport.svg", "Transport"],
    ["/images/projects/portfolio.svg", "Portfolio"],
    ["/images/projects/rana-mobile.svg", "React UI"],
  ];
  return (
    <section className="concepts">
      <p className="mono-label muted-dark center">( My stack )</p>
      <h2 className="concept-words">
        <span className="concept-left">BUILD</span>
        <span className="concept-right">SHIP</span>
      </h2>
      <p className="concept-text reveal">
        One stack, end to end. I design it, build the frontend, write the API,
        connect the database and deploy it — so nothing gets lost in between.
      </p>
      <div className="arc-row">
        {cards.map(([img, label], i) => (
          <figure key={label + i} className="arc-card img-card" data-i={i}>
            <img src={img} alt={label} />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
