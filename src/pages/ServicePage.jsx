import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import BubbleMenu from '../components/Bubblemenu';
import { SERVICES, SITE } from '../data/services';
import { GUIDES } from '../data/guides';
import useReveal from '../hooks/useReveal';

function ServiceFaq({ faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {faqs.map((item, i) => (
        <div key={item.q} className={`faq-item${open === i ? ' open' : ''}`}>
          <button
            type="button"
            className="faq-q"
            aria-expanded={open === i}
            aria-controls={`service-faq-panel-${i}`}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span>{item.q}</span>
            <span className="faq-mark" aria-hidden="true">{open === i ? '−' : '+'}</span>
          </button>
          <div id={`service-faq-panel-${i}`} className="faq-a" hidden={open !== i}>
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ServicePage() {
  useReveal();
  const { slug } = useParams();
  const service = SERVICES.find(s => s.slug === slug);
  if (!service) return <Navigate to="/services" replace />;

  const url = `${SITE.url}/services/${service.slug}`;
  const others = SERVICES.filter(s => s.slug !== service.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <SEO
        title={service.title}
        description={service.description}
        url={url}
        service={service}
        faqs={service.faqs}
        breadcrumbs={[
          { name: 'Home', url: `${SITE.url}/` },
          { name: 'Services', url: `${SITE.url}/services` },
          { name: service.name, url },
        ]}
      />
      <div className="bg-grid" aria-hidden="true" />
      <BubbleMenu />

      <main id="main-content" className="service-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
          <Link to="/services">Services</Link> <span aria-hidden="true">/</span>{' '}
          <span aria-current="page">{service.name}</span>
        </nav>

        <header className="service-hero">
          <span className="tag">{service.num} · {service.name} · Delhi NCR</span>
          <h1>{service.h1}</h1>
          <p className="service-intro speakable">{service.intro}</p>
          <div className="hero-actions">
            <Link to="/#contact" className="btn-primary"><span>Start a project →</span></Link>
            <a className="btn-secondary" href={`https://wa.me/918607492753?text=${encodeURIComponent(`Hi Tech Yantra, I want to discuss ${service.name}.`)}`} target="_blank" rel="noopener noreferrer">
              WhatsApp {SITE.phoneDisplay}
            </a>
          </div>
        </header>

        <section className="service-section" aria-labelledby="includes-heading">
          <h2 id="includes-heading">What is included</h2>
          <ul className="service-includes">
            {service.includes.map(item => <li key={item}>{item}</li>)}
          </ul>
          <p className="service-proof">{service.proof}</p>
          <p>
            {GUIDES.filter(g => g.relatedServices.includes(service.slug)).map(g => (
              <span key={g.slug}>Read the guide: <Link to={`/guides/${g.slug}`}>{g.h1}</Link>. </span>
            ))}
            See the shipped systems behind this on our <Link to="/work">recent work page</Link>,
            or read <Link to="/#process">how an engagement runs</Link> — scope, build, test, ship.
          </p>
        </section>

        <section className="service-section" aria-labelledby="service-faq-heading">
          <h2 id="service-faq-heading">{service.name} — common questions</h2>
          <ServiceFaq faqs={service.faqs} />
        </section>

        <section className="service-section" aria-labelledby="other-services-heading">
          <h2 id="other-services-heading">Other services</h2>
          <ul className="service-links">
            {others.map(s => (
              <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name} →</Link></li>
            ))}
          </ul>
        </section>

        <section className="work-cta">
          <h2>Tell us what you are building.</h2>
          <p>
            Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or WhatsApp {SITE.phoneDisplay} —
            you will hear back within one business day with next steps and a rough scope.
          </p>
          <Link to="/#contact" className="btn-primary"><span>Start a project →</span></Link>
        </section>
      </main>

      <footer className="work-footer">
        <p>
          © {new Date().getFullYear()} Tech Yantra · Noida, Delhi NCR ·{' '}
          <Link to="/">Home</Link> · <Link to="/services">Services</Link> · <Link to="/work">Work</Link> · <Link to="/guides">Guides</Link> · <Link to="/faq">FAQ</Link>
        </p>
      </footer>
    </motion.div>
  );
}
