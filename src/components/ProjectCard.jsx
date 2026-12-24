/**
 * One portfolio project card, shared by the homepage Recent Work section
 * and the /work page so the two never drift apart.
 */
export default function ProjectCard({ project, headingLevel = 3 }) {
  const Title = `h${headingLevel}`;
  return (
    <article className={`project-card ${project.alt ? 'is-alt' : ''}`}>
      <div className="project-card-head">
        <span className="project-tag">{project.tag}</span>
        <svg className="project-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {project.icon}
        </svg>
      </div>

      <div className="project-card-body">
        <Title className="project-title">{project.title}</Title>
        <p className="project-desc">{project.desc}</p>

        <div className="project-stack">
          <span className="project-stack-label">{project.stackLabel || 'Built with'}</span>
          <ul>
            {project.stack.map(tech => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
