const PROJECTS = [
  {
    title: "Rana Mobile",
    desc: "A mobile shop web experience with product showcase and a clean shopping flow.",
    img: "/images/projects/rana-mobile.svg",
    tags: "Web App · UI",
    href: "https://github.com/hasnain-0707/Rana-Mobile",
  },
  {
    title: "Online Transport Service",
    desc: "A transport booking platform concept with routes, services and enquiry flow.",
    img: "/images/projects/online-transport.svg",
    tags: "Web App · Booking",
    href: "https://github.com/hasnain-0707/online-transport-service",
  },
  {
    title: "Personal Portfolio",
    desc: "My own portfolio — SEO-ready, animated, dark/light theme and deployed live.",
    img: "/images/projects/portfolio.svg",
    tags: "Next.js · Animation",
    href: "https://hasnain-nine.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section className="projects light-section" id="work">
      <div className="projects-pin">
        <div className="projects-head">
          <p className="mono-label muted-dark">( Featured work )</p>
          <h2 className="section-title">Selected<br />Projects</h2>
          <p className="projects-note">Keep scrolling — the gallery moves sideways →</p>
        </div>
        <div className="projects-track">
          {PROJECTS.map((p, i) => (
            <article className="project-card" key={p.title}>
              <span className="project-index">0{i + 1}</span>
              <a className="project-img" href={p.href} target="_blank" rel="noreferrer">
                <img src={p.img} alt={p.title} />
              </a>
              <p className="mono-label muted-dark">{p.tags}</p>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <a className="mono-link dark-link" href={p.href} target="_blank" rel="noreferrer">Explore project <span>↗</span></a>
            </article>
          ))}
          <a className="view-all" href="https://github.com/hasnain-0707" target="_blank" rel="noreferrer">
            <span>View all<br />on GitHub ↗</span>
          </a>
        </div>
        <div className="projects-progress"><i /></div>
      </div>
    </section>
  );
}
