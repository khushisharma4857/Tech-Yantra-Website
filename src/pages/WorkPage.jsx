import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import BubbleMenu from '../components/Bubblemenu';

import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import useReveal from '../hooks/useReveal';

export default function WorkPage() {
  useReveal();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <SEO
        title="Recent Work & Portfolio | Tech Yantra, Delhi NCR"
        description="Shipped work by Tech Yantra: YantraMail AI, TestCart AI, school management ERP, dental CRM and custom business software built end-to-end in Delhi NCR."
        url="https://techyantra.org/work"
        breadcrumbs={[
          { name: 'Home', url: 'https://techyantra.org/' },
          { name: 'Work', url: 'https://techyantra.org/work' },
        ]}
      />

      <div className="bg-grid" />
      <BubbleMenu />

      <header className="work-header">
        <span className="tag">Portfolio</span>
        <h1>Products shipped,<br />not mockups.</h1>
        <p>
          Each build below was scoped, engineered, and deployed end-to-end in-house by our
          Delhi NCR team — AI products, ERP, CRM and web platforms, with the stack behind
          each one laid out in full. Explore our <Link to="/services">services</Link> to see
          what we can build for you.
        </p>
      </header>

      <main id="main-content" className="work-grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} headingLevel={2} revealDelay={(i % 3) * 0.1} />
        ))}
      </main>

      <section className="work-cta">
        <h2>Building something similar?</h2>
        <p>Tell us the problem and you'll get a rough scope and timeline within one business day.</p>
        <Link to="/#contact" className="btn-primary">
          <span>Start a project →</span>
        </Link>
      </section>

      <footer className="work-footer">
        <p>
          © {new Date().getFullYear()} Tech Yantra.{' '}
          <Link to="/">Back to home</Link>
        </p>
      </footer>
    </motion.div>
  );
}
