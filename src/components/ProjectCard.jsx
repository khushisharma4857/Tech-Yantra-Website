/**
 * One portfolio project card, shared by the homepage Recent Work section
 * and the /work page so the two never drift apart.
 *
 * Carries the scroll-reveal + 3D tilt treatment: tilt follows mouse/pen
 * only, because on touch pointermove is the scroll gesture.
 */
export default function ProjectCard({ project, headingLevel = 3, revealDelay = 0 }) {
  const Title = `h${headingLevel}`;

  const handleTilt = e => {
    if (e.pointerType === 'touch') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', (px * 9).toFixed(2) + 'deg');
    el.style.setProperty('--rx', (-py * 9).toFixed(2) + 'deg');
  };
  const resetTilt = e => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      className={`project-card tilt ${project.alt ? 'is-alt' : ''}`}
      data-reveal="up"
      style={{ '--d': `${revealDelay}s` }}
      onPointerMove={handleTilt}
      onPointerLeave={resetTilt}
    >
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
