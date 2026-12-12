import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Menu, X, Sun, Moon, MoveUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { content, projects, stack } from './data/content'
import ProjectCard from './components/ProjectCard'
import SectionLabel from './components/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [lang, setLang] = useState('en')
  const [theme, setTheme] = useState('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const root = useRef(null)
  const t = content[lang]
  const isAr = lang === 'ar'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.lang = lang
  }, [lang, isAr, theme])

  useLayoutEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker, .hero-title-line, .hero-intro, .hero-actions', {
        y: 34, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.12
      })
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el, { y: 48, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        })
      })
      gsap.utils.toArray('.sticky-title').forEach((el) => {
        ScrollTrigger.create({ trigger: el.closest('.split-section'), start: 'top top+=110', end: 'bottom bottom-=120', pin: el, pinSpacing: false })
      })
    }, root)
    return () => { ctx.revert(); lenis.destroy(); gsap.ticker.remove(tick); ScrollTrigger.getAll().forEach(x => x.kill()) }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const navLinks = [
    ['about', t.nav[0]], ['work', t.nav[1]], ['lab', t.nav[2]], ['stack', t.nav[3]]
  ]

  return (
    <div ref={root} className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="ilsemo home">𝑖𝑙𝑠𝑒𝑚𝑜<span>®</span></a>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          {navLinks.map(([id, label], i) => <a key={id} href={`#${id}`} onClick={closeMenu}><small>0{i+1}</small>{label}</a>)}
        </nav>
        <div className="nav-controls">
          <button className="language-toggle" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label="Switch language">{lang === 'en' ? 'AR' : 'EN'}<span>↗</span></button>
          <button className="icon-button theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle color theme">{theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</button>
          <button className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-frame">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="live-dot"/>{t.eyebrow}</div>
            <div className="hero-title">
              <div className="hero-title-line">{t.role}</div>
              <div className="hero-title-line accent-line">{t.role2}</div>
              <div className="hero-title-line brand-line">𝑖𝑙𝑠𝑒𝑚𝑜<span>®</span></div>
            </div>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button-primary" href="#work"><span>{t.selected}</span><ArrowUpRight size={18}/></a>
              <a className="text-link" href="#about">{t.about}<ArrowDown size={15}/></a>
            </div>
          </div>
          <div className="hero-side">
            <div className="portrait-frame">
              <div className="portrait-placeholder">
                <img className="portrait-photo" src="/images/profile.jpg" width="960" height="1280" alt={isAr ? 'الصورة الشخصية — سليمان عبد الفتاح' : 'Personal portrait — Soliman Abdelfatah'} />
                <div className="portrait-caption"><span>SA / 001</span><span>{t.portrait}</span></div>
              </div>
              <div className="portrait-badge"><span>NMU</span><i/>SOFTWARE<br/>ENGINEER</div>
            </div>
            <div className="side-meta"><span>EGYPT · 31° N</span><span>SCROLL TO EXPLORE ↓</span></div>
          </div>
          <div className="hero-index"><span>01</span><i/>INTRODUCTION</div>
        </section>

        <section id="work" className="split-section section-frame">
          <aside className="split-aside sticky-title">
            <SectionLabel number="01">{t.selected}</SectionLabel>
            <h2>{isAr ? <>أعمال<br/><em>مختارة.</em></> : <>SELECTED<br/><em>WORK.</em></>}</h2>
            <p>{t.selectedSub}</p>
            <span className="aside-count">03 / PROJECTS</span>
          </aside>
          <div className="split-content projects-list">
            {projects.map(project => <ProjectCard key={project.id} project={project} lang={lang} t={t}/>)}
          </div>
        </section>

        <section id="about" className="about-section section-frame">
          <div className="about-top">
            <SectionLabel number="02">{t.about}</SectionLabel>
            <div className="about-heading"><h2>{t.aboutTitle}</h2><span>DESIGN × ENGINEERING</span></div>
          </div>
          <div className="about-grid">
            <div className="about-image">
              <div className="workspace-art"><img className="workspace-photo" src="/images/nmu-gate.jpg" alt={isAr ? 'بوابة جامعة المنصورة الجديدة' : 'New Mansoura University gate'} /><b>SA—02</b></div>
              <span className="image-note">ACADEMIC / WORKSPACE / COMMUNITY</span>
            </div>
            <div className="about-copy">
              <span className="red-mark">“</span>
              <p>{t.aboutCopy}</p>
              <div className="about-foot"><span>01 — 04</span><span>CURIOUS BY NATURE.</span></div>
            </div>
          </div>
        </section>

        <section id="lab" className="lab-section section-frame">
          <div className="lab-heading">
            <SectionLabel number="03">{t.lab}</SectionLabel>
            <div><h2>{isAr ? <>مختبر<br/><em>الهندسة.</em></> : <>CREATIVE<br/><em>ENGINEERING.</em></>}</h2><p>{t.labSub}</p></div>
          </div>
          <div className="capability-list">
            {t.capabilities.map((item, i) => <div className="capability reveal" key={item}><span>0{i+1}</span><b>{item}</b><MoveUpRight size={18}/></div>)}
          </div>
        </section>

        <section id="stack" className="stack-section section-frame">
          <div className="stack-intro"><SectionLabel number="04">{t.stack}</SectionLabel><h2>{isAr ? <>THE<br/><em>TOOLKIT.</em></> : <>THE<br/><em>TOOLKIT.</em></>}</h2><p>{t.stackSub}</p></div>
          <div className="stack-matrix">{stack.map((item, i) => <div className="stack-item reveal" key={item}><span>0{i+1}</span><b>{item}</b><ArrowUpRight size={16}/></div>)}</div>
        </section>
      </main>

      <footer className="footer section-frame">
        <div className="footer-top"><span className="footer-brand">𝑖𝑙𝑠𝑒𝑚𝑜<span>®</span></span><span>{t.status}</span><a href="#top" className="back-top">BACK TO TOP ↑</a></div>
        <div className="footer-bottom"><span>By : SWE 𝑖𝑙𝑠𝑒𝑚𝑜</span></div>
      </footer>
    </div>
  )
}