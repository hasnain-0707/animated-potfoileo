"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="footer" id="contact">
      <div className="blinds" aria-hidden="true">{Array.from({length:7}).map((_,i)=><i key={i} />)}</div>
      <p className="mono-label muted">( Contact )</p>
      <h2 className="footer-title">
        <span className="reveal-line">Let&apos;s build</span>
        <span className="reveal-line">something <em>real.</em></span>
      </h2>
      <div className="footer-grid">
        <div>
          <p className="mono-label muted">Start a project</p>
          <a className="mono-link big" href="https://github.com/hasnain-0707" target="_blank" rel="noreferrer">GitHub — hasnain-0707 ↗</a>
          <a className="mono-link big" href="https://hasnain-nine.vercel.app/" target="_blank" rel="noreferrer">Live portfolio ↗</a>
        </div>
        <div>
          <p className="mono-label muted">Location</p>
          <p>Pakistan<br />{time} PKT</p>
        </div>
        <div>
          <p className="mono-label muted">Stack</p>
          <p>React · Next.js<br />Node · Express · MongoDB</p>
        </div>
      </div>
      <div className="giant-wordmark" aria-hidden="true">HASNAIN</div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Hasnain Tahir</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
