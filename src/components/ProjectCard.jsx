import {
  ArrowUpRight,
  ExternalLink
} from "lucide-react";

export default function ProjectCard({
  project,
  liveLabel
}) {
  return (
    <article
      className={`project-card tone-${project.tone}`}
      data-reveal
    >
      <div className="project-visual">

        <div className="visual-orbit orbit-one" />

        <div className="visual-orbit orbit-two" />

        <div className="project-symbol">
          {project.symbol}
        </div>

        <span className="project-number">
          {project.number} / 03
        </span>

        <span className="visual-corner">
          <ArrowUpRight size={19} />
        </span>

      </div>

      <div className="project-content">

        <div className="project-category">
          {project.category}
        </div>

        <h3>{project.name}</h3>

        <p>{project.description}</p>

        <div className="tag-list">
          {project.tags.map((tag) => (
            <span key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <a
          className="project-link"

          href={project.url}

          target="_blank"

          rel="noopener noreferrer"

          aria-label={`${liveLabel}: ${project.name}`}
        >
          <span>{liveLabel}</span>

          <ExternalLink size={16} />
        </a>

      </div>
    </article>
  );
}
