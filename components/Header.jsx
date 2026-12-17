"use client";
import { useState } from "react";

const LINKS = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Work", "#work"],
  ["Services", "#services"],
  ["Contact", "#contact"],
];

function Roll({ text }) {
  return (
    <span className="roll">
      <span>{text}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="header">
        <a className="logo" href="#home">HASNAIN<sup>®</sup></a>
        <div className="header-actions">
          <span className="dot-btn" aria-hidden="true"><i /></span>
          <a className="pill pill-solid" href="#contact"><Roll text="Let's Talk" /></a>
          <button className="pill pill-outline" onClick={() => setOpen(!open)} aria-expanded={open}>
            <Roll text={open ? "Close" : "Menu"} />
            <span className={`burger ${open ? "x" : ""}`}><i /><i /></span>
          </button>
        </div>
      </header>
      <nav className={`menu-overlay ${open ? "open" : ""}`}>
        {LINKS.map(([label, href], i) => (
          <a key={href} href={href} onClick={() => setOpen(false)} style={{ "--i": i }}>
            <small>0{i + 1}</small>{label}
          </a>
        ))}
        <p>MERN Stack Developer — Pakistan</p>
      </nav>
    </>
  );
}
