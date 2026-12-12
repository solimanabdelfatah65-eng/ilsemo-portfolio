import {
  useEffect,
  useState
} from "react";

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Cpu,
  Layers3,
  Sparkles,
  Terminal,
  Zap
} from "lucide-react";

import { content } from "./data/content";

import { usePortfolioMotion } from "./hooks/usePortfolioMotion";

import Navigation from "./components/Navigation";

import ProjectCard from "./components/ProjectCard";

import CreativeLab from "./components/CreativeLab";

const TECH_LIST = [
  "C++",
  "HTML5 / Canvas",
  "Tailwind CSS",
  "JavaScript ES6+",
  "GSAP & Lenis",
  "Supabase / SQL",
  "Vercel"
];

function MagneticLink({
  href,
  children,
  primary = false
}) {
  const [offset, setOffset] = useState({
    x: 0,
    y: 0
  });

  const move = (event) => {
    if (
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    setOffset({
      x:
        (event.clientX -
          rect.left -
          rect.width / 2) * 0.12,

      y:
        (event.clientY -
          rect.top -
          rect.height / 2) * 0.12
    });
  };

  return (
    <a
      href={href}

      className={`button ${
        primary
          ? "button-primary"
          : "button-glass"
      }`}

      onMouseMove={move}

      onMouseLeave={() => {
        setOffset({
          x: 0,
          y: 0
        });
      }}

      style={{
        transform: `translate3d(
          ${offset.x}px,
          ${offset.y}px,
          0
        )`
      }}
    >
      {children}
    </a>
  );
}

export default function App() {
  const [lang, setLang] = useState(
    () => localStorage.getItem("ilsemo-lang") || "en"
  );
  const [theme, setTheme] = useState(
    () => localStorage.getItem("ilsemo-theme") || "dark"
  );

  const t = content[lang];

  usePortfolioMotion();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ilsemo-lang", lang);
    localStorage.setItem("ilsemo-theme", theme);
  }, [lang, theme]);

  return (
    <div className="portfolio" dir={lang === "ar" ? "rtl" : "ltr"}>
      <Navigation lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} t={t} />
      <main>

        {/* HERO */}
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="availability hero-animate">
              <span className="availability-dot" />
              {t.greeting}
            </div>
            <h1 className="hero-animate">
              {t.headline}
              <span className="gradient-text">{t.highlight}</span>
            </h1>
            <p className="hero-description hero-animate">{t.intro}</p>
            <div className="hero-actions hero-animate">
              <MagneticLink href="#projects" primary>
                {t.explore}
                <ArrowUpRight size={18} />
              </MagneticLink>
              <MagneticLink href="#about">
                {t.aboutButton}
                <ArrowDown size={16} />
              </MagneticLink>
            </div>
            <div className="hero-meta hero-animate">
              <span><i />SOFTWARE ENGINEERING</span>
              <span>EGYPT · WORLDWIDE</span>
            </div>
          </div>

          <div className="hero-art hero-animate" data-parallax>
            <div className="hero-glow" />
            <div className="hero-orbit orbit-a" />
            <div className="hero-orbit orbit-b" />
            <div className="hero-core">
              <span className="core-small">CREATIVE</span>
              <span className="core-logo">i<span>.</span></span>
              <span className="core-small">ENGINEERING</span>
            </div>
            <div className="floating-chip chip-code"><Code2 size={16} />CODE</div>
            <div className="floating-chip chip-motion"><Zap size={16} />MOTION</div>
            <div className="floating-chip chip-design"><Sparkles size={16} />DESIGN</div>
            <span className="art-coordinate">30°02' N / 31°14' E</span>
          </div>

          <div className="scroll-cue">
            <span>{t.scroll}</span>
            <span className="scroll-line" />
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects-section section-shell" id="projects">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">{t.projectsLabel}</span>
            <h2>
              {t.projectsTitle}{" "}
              <span className="gradient-text">{t.projectsHighlight}</span>
            </h2>
            <p>{t.projectsIntro}</p>
          </div>
          <div className="projects-grid">
            {t.projects.map((project) => (
              <ProjectCard key={project.id} project={project} liveLabel={t.live} />
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section section-shell" id="about">
          <div className="section-heading" data-reveal>
            <span className="eyebrow">{t.aboutLabel}</span>
            <h2>
              {t.aboutTitle}{" "}
              <span className="gradient-text">{t.aboutHighlight}</span>
            </h2>
          </div>

          <div className="about-grid">
            <article className="about-card profile-card" data-reveal>
              <div className="profile-top">
                <div className="profile-monogram">i.</div>
                <span className="profile-status"><i />BUILDING THE NEXT</span>
              </div>
              <div className="profile-name">
                Soliman<br />Abdelfatah<span>.</span>
              </div>
              <p>{t.aboutText}</p>
              <div className="profile-bottom">
                <span>SOFTWARE ENGINEER</span>
                <span>FOUNDER · SO7BA</span>
              </div>
            </article>

            <article className="about-card stack-card" data-reveal>
              <div className="card-topline">
                <span className="eyebrow">{t.stackTitle}</span>
                <Terminal size={18} />
              </div>
              <div className="stack-grid">
                {TECH_LIST.map((item, index) => (
                  <span className="stack-item" key={item}>
                    <i>{String(index + 1).padStart(2, "0")}</i>
                    {item}
                  </span>
                ))}
              </div>
              <div className="stack-footnote">
                <Cpu size={16} />
                <span>ENGINEERED WITH INTENTION</span>
              </div>
            </article>

            <article className="about-card philosophy-card" data-reveal>
              <div className="philosophy-icon"><Layers3 size={22} /></div>
              <span className="eyebrow">MY APPROACH</span>
              <h3>
                Logic first.<br />
                <span className="gradient-text">Experience always.</span>
              </h3>
              <p>Thoughtful architecture, expressive interfaces, and meaningful interactions.</p>
              <span className="philosophy-mark">ILSEMO / 2026</span>
            </article>
          </div>
        </section>

        {/* CREATIVE LAB */}
        <CreativeLab t={t} />

        {/* CLOSING */}
        <section className="closing-section section-shell" data-reveal>
          <div className="closing-card">
            <div className="closing-glow" />
            <span className="eyebrow">THE NEXT INTERACTION</span>
            <h2>
              Ideas deserve<br />
              <span className="gradient-text">exceptional execution.</span>
            </h2>
            <a href="#home" className="back-top">
              BACK TO TOP <ArrowUpRight size={17} />
            </a>
            <span className="closing-symbol">i.</span>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <a className="footer-brand" href="#home">
          ILSEMO<span>.</span>
        </a>
        <p>{t.footer}</p>
        <span className="footer-year">© {new Date().getFullYear()}</span>
      </footer>

    </div>
  );
}


