import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import BubbleMenu from '../components/Bubblemenu';
import { SERVICES, SITE } from '../data/services';
import useReveal from '../hooks/useReveal';

export default function ServicesPage() {
  useReveal();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <SEO
        title="Software Development Services in Delhi NCR | Tech Yantra"
        description="Tech Yantra services: website development, mobile apps, AI products, ERP and school software, CRM systems, and SEO/GEO — built end-to-end in Noida, Delhi NCR."
        url={`${SITE.url}/services`}
        breadcrumbs={[
          { name: 'Home', url: `${SITE.url}/` },
          { name: 'Services', url: `${SITE.url}/services` },
        ]}
      />
      <div className="bg-grid" aria-hidden="true" />
      <BubbleMenu />

      <main id="main-content" className="service-page">
        <header className="service-hero">
          <span className="tag">Services · Delhi NCR</span>
          <h1>Six disciplines, one experienced team.</h1>
          <p className="service-intro speakable">
            Tech Yantra is a founder-led software agency in Noida, Delhi NCR. The team that
            scopes your work builds it and ships it — websites, apps, AI products, ERP, CRM
            and the SEO/GEO that gets them found.
          </p>
        </header>

        <section className="service-section" aria-label="All services">
          <div className="services-grid">
            {SERVICES.map(service => (
              <article key={service.slug} className="service-card">
                <span className="service-num">{service.num}</span>
                <h2 className="service-card-title">
                  <Link to={`/services/${service.slug}`}>{service.name}</Link>
                </h2>
                <p>{service.description}</p>
                <Link className="service-card-link" to={`/services/${service.slug}`}>
                  {service.name} details →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="work-cta">
          <h2>Not sure which one you need?</h2>
          <p>Tell us the problem on WhatsApp {SITE.phoneDisplay} and we will scope the smallest build that solves it.</p>
          <Link to="/#contact" className="btn-primary"><span>Start a project →</span></Link>
        </section>
      </main>

      <footer className="work-footer">
        <p>
          © {new Date().getFullYear()} Tech Yantra · Noida, Delhi NCR ·{' '}
          <Link to="/">Home</Link> · <Link to="/work">Work</Link> · <Link to="/guides">Guides</Link> · <Link to="/faq">FAQ</Link>
        </p>
      </footer>
    </motion.div>
  );
}
