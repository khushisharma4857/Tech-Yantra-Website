import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import BubbleMenu from '../components/Bubblemenu';
import { SERVICES, SITE } from '../data/services';
import { ALL_FAQS, FAQ_GROUPS, GUIDES, START_STEPS } from '../data/guides';
import useReveal from '../hooks/useReveal';

const fade = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: 'easeOut' },
};

function FaqList({ faqs, idPrefix }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {faqs.map((item, i) => (
        <div key={item.q} className={`faq-item${open === i ? ' open' : ''}`}>
          <button
            type="button"
            className="faq-q"
            aria-expanded={open === i}
            aria-controls={`${idPrefix}-panel-${i}`}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span>{item.q}</span>
            <span className="faq-mark" aria-hidden="true">{open === i ? '−' : '+'}</span>
          </button>
          <div id={`${idPrefix}-panel-${i}`} className="faq-a" hidden={open !== i}>
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function PageFooter() {
  return (
    <footer className="work-footer">
      <p>
        © {new Date().getFullYear()} Tech Yantra · Noida, Delhi NCR ·{' '}
        <Link to="/">Home</Link> · <Link to="/services">Services</Link> ·{' '}
        <Link to="/work">Work</Link> · <Link to="/guides">Guides</Link> ·{' '}
        <Link to="/faq">FAQ</Link>
      </p>
    </footer>
  );
}

function Cta() {
  return (
    <section className="work-cta">
      <h2>Tell us what you are building.</h2>
      <p>
        Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or WhatsApp {SITE.phoneDisplay} —
        you will hear back within one business day with next steps and a rough scope.
      </p>
      <Link to="/#contact" className="btn-primary"><span>Start a project →</span></Link>
    </section>
  );
}

export function FaqPage() {
  useReveal();
  const url = `${SITE.url}/faq`;
  return (
    <motion.div {...fade}>
      <SEO
        title="Software Development FAQ: Cost, Timelines, CRM vs ERP | Tech Yantra"
        description="Straight answers from Tech Yantra, Delhi NCR: how to choose a software agency, what website, app and school ERP builds cost, website vs app, CRM vs ERP, maintenance, SEO/AEO/GEO."
        url={url}
        faqs={ALL_FAQS}
        howTo={{ name: 'How to start a project with Tech Yantra', steps: START_STEPS }}
        breadcrumbs={[
          { name: 'Home', url: `${SITE.url}/` },
          { name: 'FAQ', url },
        ]}
      />
      <div className="bg-grid" aria-hidden="true" />
      <BubbleMenu />
      <main id="main-content" className="service-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
          <span aria-current="page">FAQ</span>
        </nav>
        <header className="service-hero">
          <span className="tag">FAQ · Tech Yantra, Delhi NCR</span>
          <h1>Questions people ask before building software.</h1>
          <p className="service-intro speakable">
            Tech Yantra is a founder-led software agency in Noida, Delhi NCR, with an
            experienced in-house team building websites, mobile apps, AI products, ERP
            and CRM systems. Below are straight answers on choosing an agency, cost,
            timelines, website vs app, CRM vs ERP, maintenance and getting found on
            Google and inside AI answers — no invented prices or promises.
          </p>
        </header>

        {FAQ_GROUPS.map((group, gi) => (
          <section key={group.heading} className="service-section" aria-labelledby={`faq-group-${gi}`}>
            <h2 id={`faq-group-${gi}`}>{group.heading}</h2>
            <FaqList faqs={group.faqs} idPrefix={`faq-g${gi}`} />
          </section>
        ))}

        <section className="service-section" aria-labelledby="start-heading">
          <h2 id="start-heading">How to start a project with Tech Yantra</h2>
          <ol className="guide-steps">
            {START_STEPS.map(step => (
              <li key={step.name}>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p>
            Prefer reading first? See our <Link to="/guides">guides</Link> or the{' '}
            <Link to="/services">six services</Link> in detail.
          </p>
        </section>
        <Cta />
      </main>
      <PageFooter />
    </motion.div>
  );
}

export function GuidesPage() {
  useReveal();
  const url = `${SITE.url}/guides`;
  return (
    <motion.div {...fade}>
      <SEO
        title="Guides: School Software, Website Cost, CRM vs ERP | Tech Yantra"
        description="Practical guides from Tech Yantra, Delhi NCR — choosing school management software, what decides website development cost in India, and CRM vs ERP for small business."
        url={url}
        breadcrumbs={[
          { name: 'Home', url: `${SITE.url}/` },
          { name: 'Guides', url },
        ]}
      />
      <div className="bg-grid" aria-hidden="true" />
      <BubbleMenu />
      <main id="main-content" className="service-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
          <span aria-current="page">Guides</span>
        </nav>
        <header className="service-hero">
          <span className="tag">Guides · Tech Yantra, Delhi NCR</span>
          <h1>Guides for people buying software.</h1>
          <p className="service-intro speakable">
            Written from shipped work by Tech Yantra&apos;s experienced in-house team in
            Delhi NCR: how to choose school management software, what actually decides
            website cost in India, and whether your business needs CRM or ERP first.
          </p>
        </header>
        <section className="service-section" aria-label="All guides">
          <div className="services-grid">
            {GUIDES.map(guide => (
              <article key={guide.slug} className="service-card">
                <span className="service-num">{guide.tag}</span>
                <h2 className="service-card-title">
                  <Link to={`/guides/${guide.slug}`}>{guide.h1}</Link>
                </h2>
                <p>{guide.description}</p>
                <Link className="service-card-link" to={`/guides/${guide.slug}`}>
                  Read the guide →
                </Link>
              </article>
            ))}
          </div>
          <p>
            Short on time? The <Link to="/faq">FAQ page</Link> answers the same
            questions in a paragraph each.
          </p>
        </section>
        <Cta />
      </main>
      <PageFooter />
    </motion.div>
  );
}

export function GuidePage() {
  useReveal();
  const { slug } = useParams();
  const guide = GUIDES.find(g => g.slug === slug);
  if (!guide) return <Navigate to="/guides" replace />;
  const url = `${SITE.url}/guides/${guide.slug}`;
  const related = SERVICES.filter(s => guide.relatedServices.includes(s.slug));
  const others = GUIDES.filter(g => g.slug !== guide.slug);
  return (
    <motion.div {...fade}>
      <SEO
        title={guide.title}
        description={guide.description}
        url={url}
        type="article"
        faqs={guide.faqs}
        howTo={guide.steps || null}
        article={{ headline: guide.h1, published: guide.updated, updated: guide.updated }}
        breadcrumbs={[
          { name: 'Home', url: `${SITE.url}/` },
          { name: 'Guides', url: `${SITE.url}/guides` },
          { name: guide.h1, url },
        ]}
      />
      <div className="bg-grid" aria-hidden="true" />
      <BubbleMenu />
      <main id="main-content" className="service-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
          <Link to="/guides">Guides</Link> <span aria-hidden="true">/</span>{' '}
          <span aria-current="page">{guide.tag}</span>
        </nav>
        <header className="service-hero">
          <span className="tag">{guide.tag} · Tech Yantra</span>
          <h1>{guide.h1}</h1>
          <p className="service-intro speakable">{guide.intro}</p>
        </header>

        {guide.sections.map(section => (
          <section key={section.h} className="service-section">
            <h2>{section.h}</h2>
            {section.paras.map(p => <p key={p.slice(0, 40)}>{p}</p>)}
            {section.bullets && (
              <ul className="service-includes">
                {section.bullets.map(b => <li key={b}>{b}</li>)}
              </ul>
            )}
            {section.table && (
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>{section.table.head.map(h => <th key={h || 'blank'} scope="col">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map(row => (
                      <tr key={row[0]}>
                        <th scope="row">{row[0]}</th>
                        <td>{row[1]}</td>
                        <td>{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        {guide.steps && (
          <section className="service-section" aria-labelledby="guide-steps-heading">
            <h2 id="guide-steps-heading">{guide.steps.name}</h2>
            <ol className="guide-steps">
              {guide.steps.steps.map(step => (
                <li key={step.name}>
                  <h3>{step.name}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="service-section" aria-labelledby="guide-faq-heading">
          <h2 id="guide-faq-heading">Common questions</h2>
          <FaqList faqs={guide.faqs} idPrefix="guide-faq" />
        </section>

        <section className="service-section" aria-labelledby="guide-related-heading">
          <h2 id="guide-related-heading">Related services and guides</h2>
          <ul className="service-links">
            {related.map(s => (
              <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name} →</Link></li>
            ))}
            {others.map(g => (
              <li key={g.slug}><Link to={`/guides/${g.slug}`}>{g.h1} →</Link></li>
            ))}
            <li><Link to="/faq">All FAQs →</Link></li>
          </ul>
        </section>
        <Cta />
      </main>
      <PageFooter />
    </motion.div>
  );
}
