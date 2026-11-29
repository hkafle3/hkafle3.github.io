import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  MdEmail,
  MdArrowOutward,
  MdPlace,
  MdSchool,
  MdAutoAwesome,
  MdEmojiEvents,
} from "react-icons/md";
import { TbNotes } from "react-icons/tb";
import Cursor from "./components/Cursor";
import HoverLink from "./components/HoverLink";
import Starfield from "./components/Starfield";
import useReveal from "./components/useReveal";
import {
  site,
  about,
  education,
  projects,
  experience,
  skills,
  type Project,
} from "./data";

const rotating = ["build AI tools", "explain math", "love hard problems"];

const navLinks = [
  { id: "about", label: "ABOUT" },
  { id: "work", label: "WORK" },
  { id: "experience", label: "EXPERIENCE" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <a href="#top" className="brand" aria-label="Back to top">
        {site.initials}
      </a>
      <nav>
        <ul>
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>
                <HoverLink text={l.label} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function SideRail() {
  return (
    <>
      <div className="side-icons">
        <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <FaLinkedinIn />
        </a>
        <a href={`mailto:${site.email}`} aria-label="Email">
          <MdEmail />
        </a>
      </div>
      <a className="resume-button" href={site.resume} target="_blank" rel="noreferrer">
        <HoverLink text="RESUME" />
        <TbNotes />
      </a>
    </>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % rotating.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="top">
      <Starfield />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-name">
          <p className="hero-hello">Hi, I'm</p>
          <h1>
            HARDIK
            <br />
            <span>KAFLE</span>
          </h1>
        </div>
        <div className="hero-side">
          <p className="hero-rotate" aria-live="polite">
            <span className="hero-i">I</span>
            <span className="hero-words">
              {rotating.map((word, n) => (
                <span key={word} className={n === i ? "on" : ""}>
                  {word}
                </span>
              ))}
            </span>
          </p>
          <p className="hero-intro">{site.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#work">
              See my work
            </a>
            <a className="btn" href={site.resume} target="_blank" rel="noreferrer">
              Resume <MdArrowOutward />
            </a>
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll to about">
        <span />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="about-grid">
        <div className="reveal">
          <h2 className="eyebrow">About me</h2>
          <p className="about-text">{about}</p>
        </div>
        <aside className="about-card reveal">
          <span className="corner tl" aria-hidden="true" />
          <span className="corner br" aria-hidden="true" />
          <div className="about-row">
            <span className="label">
              <MdPlace /> From
            </span>
            <span className="about-value">{site.location}</span>
          </div>
          <div className="about-row">
            <span className="label">
              <MdSchool /> Studied
            </span>
            <span className="about-value">
              {education.school}
              <small>
                {education.degree}, {education.date}
              </small>
            </span>
          </div>
          <div className="about-row">
            <span className="label">
              <MdAutoAwesome /> Into
            </span>
            <span className="chips">
              {education.interests.map((x) => (
                <span className="chip" key={x}>
                  {x}
                </span>
              ))}
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}

function ProjectVisual({ p, index }: { p: Project; index: number }) {
  if (p.image) {
    return (
      <div className="project-visual">
        <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
      </div>
    );
  }
  return (
    <div className="project-visual project-visual-blank" aria-hidden="true">
      <span className="blank-num">0{index + 1}</span>
      <span className="blank-title">{p.title}</span>
      <span className="blank-stack">{p.stack.join("  /  ")}</span>
    </div>
  );
}

function Work() {
  return (
    <section className="section work" id="work">
      <div className="section-head reveal">
        <h2>
          My <span>work</span>
        </h2>
      </div>
      <div className="projects">
        {projects.map((p, n) => {
          const primary = p.links[0]?.href;
          return (
            <article className={`project reveal ${n % 2 ? "flip" : ""}`} key={p.title}>
              {primary ? (
                <a href={primary} target="_blank" rel="noreferrer" className="project-visual-link">
                  <ProjectVisual p={p} index={n} />
                </a>
              ) : (
                <ProjectVisual p={p} index={n} />
              )}
              <div className="project-body">
                <div className="project-num">0{n + 1}</div>
                <h3>{p.title}</h3>
                <p className="project-tag">{p.tag}</p>
                {p.award && (
                  <p className="project-award">
                    <MdEmojiEvents aria-hidden="true" /> {p.award}
                  </p>
                )}
                <p className="project-desc">{p.description}</p>
                <ul className="stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.links.length > 0 && (
                  <div className="project-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label} <MdArrowOutward />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="section-head reveal">
        <h2>
          Experience <span>&</span> teaching
        </h2>
      </div>
      <div className="timeline">
        <div className="timeline-line" aria-hidden="true">
          <div className="timeline-dot" />
        </div>
        {experience.map((j) => (
          <div className="job reveal" key={j.role + j.org}>
            <div className="job-head">
              <div>
                <h3>{j.role}</h3>
                <p className="job-org">
                  {j.org}
                  {j.place ? `, ${j.place}` : ""}
                </p>
              </div>
              {j.date && <p className="job-date">{j.date}</p>}
            </div>
            <p className="job-desc">{j.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const [play, setPlay] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlay(!mq.matches);
  }, []);

  return (
    <section className="section skills" id="skills">
      <div className="section-head reveal">
        <h2>
          What I <span>use</span>
        </h2>
      </div>
      <div className="skill-rows">
        {skills.map((g, n) => (
          <div className="skill-row" key={g.group}>
            <h3 className="skill-label">{g.group}</h3>
            <div className="skill-track">
              <Marquee
                speed={30 + n * 4}
                direction={n % 2 ? "right" : "left"}
                gradient={false}
                autoFill
                play={play}
                pauseOnHover
              >
                {g.items.map((s) => (
                  <span className="pill" key={s}>
                    {s}
                  </span>
                ))}
              </Marquee>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Cursor />
      <Header />
      <SideRail />
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
      </main>
    </>
  );
}
