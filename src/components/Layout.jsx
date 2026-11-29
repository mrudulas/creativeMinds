import React, { useState } from "react";

const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Programs", "/programs"],
  ["Activities", "/activities"],
  ["Our Team", "/staff"],
  ["Celebrations", "/celebrations"],
  ["Fee Structure", "/fees"],
  ["Gallery", "/gallery"],
  // ["Admissions", "/admissions"],
  // ["Contact", "/contact"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <span>✦ Admissions open for the academic year</span>
      </div>
      <header className="header wrap">
        <a className="brand" href="/">
          <span className="brand-mark">
            CM<span>✦</span>
          </span>
          <span>
          Creative Minds Play School<small>LEARN • PLAY • GROW</small>
          </span>
        </a>
       
        <nav className={open ? "nav open" : "nav"}>
          {links.map(([label, path]) => (
            <a
              key={path}
              href={path}
              onClick={() => setOpen(false)}
              className={location.pathname === path ? "active" : ""}
            >
              {label}
            </a>
          ))}
        </nav>
        {/* <a className="btn btn-small header-cta" href="/admissions">
          Enquire Now ↗
        </a> */}
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      {/* <div className="wrap footer-grid">
        <div>
          <a className="brand footer-brand" href="/">
            <span className="brand-mark">
              K<span>✦</span>
            </span>
            <span>
            Creative Minds Play School<small>LEARN • PLAY • GROW</small>
            </span>
          </a>
          <p>
            A happy little world where curious minds, kind hearts and confident
            learners grow together.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          {links.slice(1, 6).map(([n, p]) => (
            <a key={p} href={p}>
              {n}
            </a>
          ))}
        </div>
        <div>
          <h4>Get in touch</h4>
         
        </div>
        <div>
          <h4>Stay connected</h4>
          <p>Follow school life, events and little milestones.</p>
          <div className="social">
            <a href="#facebook" aria-label="Facebook">
              <h6>facebook</h6>
            </a>
           
          </div>
        </div>
      </div> */}
      <div className="copyright wrap">
        <span>
          © {new Date().getFullYear()} Creative Minds Play School. All rights reserved.
        </span>
        <span>Made with care for little learners ♥</span>
      </div>
    </footer>
  );
}
export function PageHero({ eyebrow, title, desc }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="eyebrow">{eyebrow || "WELCOME TO Creative Minds Play School"}</div>
        <h1>{title}</h1>
        {desc && <p>{desc}</p>}
        <div className="crumb">
          <a href="/">Home</a> / {title}
        </div>
      </div>
      <span className="hero-spark s1">✳</span>
      <span className="hero-spark s2">✦</span>
    </section>
  );
}
export function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="section-title">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}
export function CTA() {
  return (
    <section className="cta wrap">
      <div>
        <div className="eyebrow">YOUR CHILD'S NEXT ADVENTURE</div>
        <h2>
          Let's make wonderful
          <br />
          things happen together.
        </h2>
        <p>Come visit Creative Minds Play School and experience the joy of learning.</p>
      </div>
      {/* <a className="btn btn-light" href="/admissions">
        Start an enquiry <span>↗</span>
      </a> */}
      <span className="cta-star">✳</span>
    </section>
  );
}
