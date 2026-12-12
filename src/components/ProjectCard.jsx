import { ArrowUpRight } from 'lucide-react'

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual visual-${type}`} aria-hidden="true">
      <div className="visual-topline"><span>𝑖𝑙𝑠𝑒𝑚𝑜 / DIGITAL SYSTEMS</span><span>LIVE INTERFACE ↗</span></div>
      {type === 'cafe' && <div className="mock-pos"><div className="mock-sidebar"><i/><i/><i/><i/></div><div className="mock-main"><div className="mock-heading"/><div className="mock-stats"><i/><i/><i/></div><div className="mock-chart"><b/><b/><b/><b/><b/><b/><b/><b/><b/></div><div className="mock-lines"><i/><i/><i/></div></div></div>}
      {type === 'menu' && <div className="menu-mock"><span>CAFÉ AL FOUAD</span><strong>GOOD<br/>TASTE.</strong><div className="menu-dots"><i/><i/><i/></div><small>MENU / 2025</small></div>}
      {type === 'roastery' && <div className="roast-mock"><span>AL FOUAD / ROASTERY</span><strong>THE ART<br/>OF COFFEE.</strong><div className="coffee-orb"/></div>}
      <div className="visual-index">INTERFACE STUDY — 0{type === 'cafe' ? '1' : type === 'menu' ? '2' : '3'}</div>
    </div>
  )
}

export default function ProjectCard({ project, lang, t }) {
  const isAr = lang === 'ar'
  return (
    <article className="project-card reveal">
      <div className="project-card-head"><span className="project-number">{project.id}</span><span className="project-kind">CASE STUDY / 2025—26</span></div>
      <ProjectVisual type={project.visual}/>
      <div className="project-info">
        <div><p className="project-kicker">{project.title}</p><h3>{project.name}</h3></div>
        <p className="project-description">{isAr ? project.ar : project.en}</p>
        <div className="project-bottom">
          <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <a className="live-link" href={project.url} target="_blank" rel="noreferrer"><span>{t.viewLive}</span><ArrowUpRight size={17}/></a>
        </div>
      </div>
    </article>
  )
}