import { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import BubbleMenu from '../components/Bubblemenu';
import ContactForm from '../components/ContactForm';
import { projects } from '../data/projects';
import useReveal from '../hooks/useReveal';
import { Coverflow } from '../components/CrazyFX';
import LiveDemo from '../components/LiveDemo';
import { useMagnetic, useScrollVelocity } from '../hooks/useCrazy';

// three.js hero emblem, split into its own chunk and only fetched when the
// homepage renders; the SVG rings below stay as the instant fallback.
const Yantra3D = lazy(() => import('../components/Yantra3D'));

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { num: '01', title: 'Web Platforms', desc: 'Marketing sites to full SaaS applications — React, Next.js, MERN, built for speed and SEO from day one.', icon: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18M8 21h8" /></> },
  { num: '02', title: 'Mobile Apps', desc: 'Cross-platform apps that share a codebase with your web product, so features ship once, not twice.', icon: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></> },
  { num: '03', title: 'AI Products', desc: 'LLM-powered tools — email automation, resume analysis, chat assistants — built on Gemini and Claude APIs.', icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></> },
  { num: '04', title: 'ERP Systems', desc: 'Custom operational software — school management, inventory, workflow tools tailored to how your team actually works.', icon: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></> },
  { num: '05', title: 'CRM & CLM', desc: 'Client and contract lifecycle tools that keep sales, delivery, and renewals in one system of record.', icon: <path d="M17 20a5 5 0 00-10 0M12 12a4 4 0 100-8 4 4 0 000 8z" /> },
  { num: '06', title: 'SEO & GEO', desc: 'Technical SEO and generative-engine optimization so your business surfaces in both search and AI answers.', icon: <><path d="M3 12l4-8 4 8 4-8 4 8" /><path d="M3 18h18" /></> }
];

const WHY_POINTS = [
  { title: 'Founder-led, team-built', desc: 'You deal directly with Khushi, who leads an experienced in-house team — no account managers, no lost-in-translation briefs.' },
  { title: 'Full-stack by default', desc: 'Frontend, backend, database, deployment — one coherent build instead of stitched-together vendors.' },
  { title: 'AI-native tooling', desc: 'Every product is built with a path to AI features — automation, generation, or analysis — from day one.' },
  { title: 'QA is not an afterthought', desc: 'Test coverage and E2E automation are part of delivery, not a favor.' }
];

/**
 * The layers we own on a typical build. Every technology listed here is one
 * already used in the shipped work on the portfolio page - this diagram is a
 * factual summary of the stack, not a capability wish-list.
 */
const STACK_LAYERS = [
  { layer: 'Interface', tech: 'React · Next.js', note: 'What your users touch' },
  { layer: 'Application', tech: 'Node.js · Express · Python', note: 'Business logic and APIs' },
  { layer: 'Data', tech: 'MongoDB · PostgreSQL', note: 'Schema, migrations, integrity' },
  { layer: 'Intelligence', tech: 'Gemini · Claude APIs', note: 'Automation and generation' },
  { layer: 'Quality', tech: 'Playwright E2E', note: 'Regression suites before release' },
  { layer: 'Delivery', tech: 'AWS · Google OAuth', note: 'Deployment, auth, monitoring' }
];

const PRICING = [
  { tier: 'Project', amt: 'Fixed scope', small: '/ one-off', desc: 'A defined deliverable, quoted after scoping.', features: ['Website or MVP build', 'Fixed timeline & price', '2 rounds of revisions', '30-day post-launch support'], btn: 'Get a quote', featured: false },
  { tier: 'Retainer', amt: 'Monthly', small: '/ ongoing', desc: 'For products that keep evolving.', features: ['Dedicated build hours each month', 'Feature roadmap ownership', 'Priority turnaround', 'Direct Slack/WhatsApp line'], btn: 'Start a retainer', featured: true },
  { tier: 'Consulting', amt: 'Hourly', small: '/ advisory', desc: 'Architecture reviews, audits, and unblocking.', features: ['Technical audits', 'AI-integration strategy', 'Code & QA review', 'No minimum commitment'], btn: 'Book a session', featured: false }
];


/* How an engagement actually runs. Every step maps to a commitment already
   stated on this page (scoping before quote, QA in delivery, 30-day
   post-launch support on projects) — no invented process theatre. */
const PROCESS = [
  { step: '01', title: 'Scope', desc: 'We talk through what you are building and what it has to do. You get a defined scope and a fixed quote before any code is written.' },
  { step: '02', title: 'Build', desc: 'Design, frontend, backend and database in one codebase, built by our experienced team under one roof. You see progress as it ships, not at the end.' },
  { step: '03', title: 'Test', desc: 'E2E suites and QA run before release, so regressions are caught by us, not by your users.' },
  { step: '04', title: 'Ship & support', desc: 'Deployment, auth and monitoring handled. Projects include 30 days of post-launch support; retainers keep building month to month.' }
];

const FAQS = [
  { q: 'Who will actually build my product?', a: 'Our in-house team. Tech Yantra is founder-led: Khushi scopes your project and leads the experienced team that designs, builds and ships it. There are no account managers or subcontracted layers in between.' },
  { q: 'What do you build?', a: 'Web platforms, mobile apps, AI products, ERP systems, CRM/CLM tools, and technical SEO/GEO. Recent work includes an AI email assistant, a QA platform, and school and clinic management systems.' },
  { q: 'How is a project priced?', a: 'Projects are fixed-scope and quoted after a scoping conversation, so the price is known before work starts. Ongoing work runs on a monthly retainer, and consulting is hourly with no minimum commitment.' },
  { q: 'Where are you based?', a: 'Noida, India, working remote-first across time zones. Most communication happens over WhatsApp and email, and you can expect a reply within one business day.' },
  { q: 'Can you add AI to an existing product?', a: 'Yes. AI features — automation, generation, analysis — are built on Gemini and Claude APIs and can be added to an existing web or mobile product, not only new builds.' }
];

// Manifesto copy split into words for the scroll-scrubbed highlight. The
// wording is unchanged from the previous paragraph; accents preserved.
const MANIFESTO = [
  ['A', 0], ['yantra', 1], ['is', 0], ['an', 0], ['instrument', 0],
  ['engineered', 0], ['for', 0], ['exactly', 0], ['one', 0], ['purpose.', 0],
  ["That's", 0], ['the', 0], ['standard', 0], ['we', 0], ['build', 0], ['to', 0],
  ['—', 0], ['software', 0], ['shaped', 0], ['around', 0], ['your', 0],
  ['business,', 0], ['not', 0], ['bent', 0], ['to', 0], ['fit', 0],
  ["someone", 0], ["else's", 0], ['template.', 0], ['An', 0], ['experienced', 0], ['team.', 0],
  ['One', 0], ['codebase.', 0], ['One', 0], ['outcome:', 0], ['work', 0],
  ['that', 0], ['runs', 0], ['the', 0], ['way', 0], ['you', 1], ['actually', 0],
  ['run.', 0]
];

/** Heading whose words rise in one by one when scrolled into view. */
function SplitHeading({ text }) {
  return (
    <h2 className="split-head" data-reveal="words">
      {text.split(' ').map((word, i) => (
        <span key={i} className="w-wrap">
          <span className="w" style={{ '--i': i }}>{word}&nbsp;</span>
        </span>
      ))}
    </h2>
  );
}


/** FAQ accordion: real <button>s, aria-expanded, one open at a time. */
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {FAQS.map((item, i) => (
        <div key={item.q} className={`faq-item${open === i ? ' open' : ''}`} data-reveal="up" style={{ '--d': `${i * 0.06}s` }}>
          <button
            type="button"
            className="faq-q"
            aria-expanded={open === i}
            aria-controls={`faq-panel-${i}`}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span>{item.q}</span>
            <span className="faq-mark" aria-hidden="true">{open === i ? '−' : '+'}</span>
          </button>
          <div id={`faq-panel-${i}`} className="faq-a" hidden={open !== i}>
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  useReveal();
  useMagnetic();
  useScrollVelocity();
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        // Land everything in its final state: these elements start hidden in
        // CSS, so skipping the tweens without this would leave blank sections.
        gsap.set('.reveal, .manifesto-word', { opacity: 1, y: 0 });
        document.querySelectorAll('.count').forEach(el => {
          el.innerText = el.getAttribute('data-target');
        });
        return;
      }

      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.eyebrow', { opacity: 0, y: 20, duration: 0.6 })
        .from('.hero h1', { opacity: 0, y: 30, duration: 0.8 }, '-=.3')
        .from('.hero-left p', { opacity: 0, y: 20, duration: 0.6 }, '-=.4')
        .from('.stack-pills span', { opacity: 0, y: 12, stagger: 0.06, duration: 0.5 }, '-=.3')
        .from('.hero-actions > *', { opacity: 0, y: 16, stagger: 0.1, duration: 0.5 }, '-=.2')
        .from('.hero-stats .stat', { opacity: 0, y: 16, stagger: 0.1, duration: 0.5 }, '-=.3')
        .from('.yantra-wrap', { opacity: 0, scale: 0.8, duration: 1, ease: 'power2.out' }, '-=1');

      // Counters: IntersectionObserver, not ScrollTrigger — phone browser
      // chrome resizing the viewport made trigger positions drift.
      if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.count').forEach(el => {
          el.innerText = el.getAttribute('data-target');
        });
      }
      const counterIO = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          counterIO.unobserve(entry.target);
          const el = entry.target;
          const target = +el.getAttribute('data-target');
          const counter = { value: 0 };
          gsap.to(counter, {
            value: target, duration: 1.6, ease: 'power2.out',
            onUpdate: () => { el.innerText = Math.floor(counter.value); },
            onComplete: () => { el.innerText = target; }
          });
        });
      }, { threshold: 0.4 });
      if (counterIO) document.querySelectorAll('.count').forEach(el => counterIO.observe(el));

      // Manifesto: words light up one by one as you scroll through the
      // sticky section. Scrubbed, so it tracks the finger on a phone.
      const words = gsap.utils.toArray('.manifesto-word');
      if (words.length) {
        gsap.to(words, {
          opacity: 1, stagger: 0.06, ease: 'none',
          scrollTrigger: {
            trigger: '.perspective-container',
            start: 'top 75%', end: 'bottom 85%', scrub: 0.4
          }
        });
        gsap.fromTo('.perspective-text',
          { rotateX: 14, scale: 0.96 },
          {
            rotateX: 0, scale: 1, ease: 'none',
            scrollTrigger: {
              trigger: '.perspective-container',
              start: 'top 80%', end: 'center center', scrub: 0.4
            }
          });
      }
    });

    // Manifesto fail-safe: once the section is scrolled past, every word
    // must be fully lit even if the scrub tween never ran.
    const manifestoSweep = () => {
      const box = document.querySelector('.perspective-container');
      if (box && box.getBoundingClientRect().bottom < window.innerHeight) {
        document.querySelectorAll('.manifesto-word').forEach(w => { w.style.opacity = '1'; });
        window.removeEventListener('scroll', manifestoSweep);
      }
    };
    window.addEventListener('scroll', manifestoSweep, { passive: true });

    return () => {
      window.removeEventListener('scroll', manifestoSweep);
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // 3D tilt + glare that follows the pointer. Mouse/pen only: on touch,
  // pointermove is the scroll gesture, and hijacking it would fight the
  // page scroll. Touch users get the reveal animation + press feedback.
  const handleTilt = e => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    if (e.pointerType === 'touch') return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', (px * 10).toFixed(2) + 'deg');
    el.style.setProperty('--rx', (-py * 10).toFixed(2) + 'deg');
  };
  const resetTilt = e => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <SEO />
      <div className="bg-grid" aria-hidden="true" />
      <BubbleMenu />

      <main id="main-content">
        <section className="hero">
          <div className="hero-left">
            <div className="eyebrow">Full-stack software studio · Noida, IN</div>
            <h1>Instruments for<br /><span className="grad">precision-built</span> business.</h1>
            <p>Tech Yantra designs and ships production software — web platforms, AI products, ERP and CRM systems — engineered end-to-end by an experienced in-house team, not a relay of freelancers.</p>
            <div className="stack-pills">
              <span>Web Apps</span><span>AI / LLM Products</span><span>ERP</span><span>CRM</span><span>Automation</span>
            </div>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary"><span>Start a project →</span></a>
              <Link to="/work" className="btn-secondary">View recent work</Link>
            </div>
            <div className="hero-stats">
              <div className="stat"><b className="count" data-target="12">12</b><span>Projects shipped</span></div>
              <div className="stat"><b className="count" data-target="9">9</b><span>Clients served</span></div>
              <div className="stat"><b className="count" data-target="100">100</b><span>% in-house build</span></div>
            </div>
          </div>
          <div className="hero-right">
            <div className="yantra-wrap">
              <div className="yantra-glow" aria-hidden="true" />
              <Suspense fallback={<div className="yantra-loading" aria-hidden="true" />}>
                <Yantra3D />
              </Suspense>
              {['WEB', 'AI', 'ERP', 'CRM', 'APP'].map((label, i) => (
                <span key={label} className={`orbit-chip chip-${i}`} aria-hidden="true">{label}</span>
              ))}
              <span className="drag-hint" aria-hidden="true">⟲ drag to spin</span>
            </div>
          </div>
        </section>


        <div className="perspective-container">
          <div className="perspective-eyebrow"><span>scroll to read</span></div>
          <div className="perspective-sticky">
            <p className="perspective-text">
              {MANIFESTO.map(([word, accent], i) => (
                <span key={i} className={`manifesto-word${accent ? ' accent' : ''}`}>{word} </span>
              ))}
            </p>
          </div>
        </div>

        <section className="section-pad" id="services">
          <div className="section-head">
            <span className="tag" data-reveal="left">What we build</span>
            <SplitHeading text="Six disciplines, one team." />
            <p data-reveal="up" style={{ '--d': '.15s' }}>No handoffs between agencies. The team that scopes the work builds it and ships it.</p>
          </div>
          <div className="services-grid">
            {SERVICES.map((service, i) => (
              <div key={service.num} className="service-card tilt" data-reveal="up" style={{ '--d': `${(i % 3) * 0.09}s` }} onPointerMove={handleTilt} onPointerLeave={resetTilt}>
                <span className="service-num">{service.num}</span>
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">{service.icon}</svg>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section-pad demo-section" id="demo">
          <div className="section-head">
            <span className="tag" data-reveal="left">Don't take our word for it</span>
            <SplitHeading text="Tap the software." />
            <p data-reveal="up" style={{ '--d': '.15s' }}>A working miniature of a school ERP like the ones we ship. Switch modules, mark attendance, collect fees — this is what your office's day could feel like.</p>
          </div>
          <LiveDemo />
        </section>

        <section className="work-teaser" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--sx', (e.clientX - r.left) + 'px'); e.currentTarget.style.setProperty('--sy', (e.clientY - r.top) + 'px'); }}>
          <span className="tag" data-reveal="up">Recent Work</span>
          <SplitHeading text="Products shipped, not mockups." />
          <p data-reveal="up" style={{ '--d': '.15s' }}>From AI-powered SaaS platforms to custom ERPs, explore the detailed case studies of systems we've engineered end-to-end.</p>
          {/* Show real work here, not just a heading and a link: the first
              three projects from the same data the /work page renders. */}
          <Coverflow projects={projects} />
          <Link to="/work" className="btn-primary" data-reveal="scale"><span>Explore Full Portfolio →</span></Link>
        </section>

        <section className="section-pad">
          <div className="section-head">
            <span className="tag" data-reveal="left">Why Tech Yantra</span>
            <SplitHeading text="Experienced team. Zero relay." />
          </div>
          <div className="why-grid">
            <div className="why-list">
              {WHY_POINTS.map((item, i) => (
                <div key={item.title} className="why-item" data-reveal="left" style={{ '--d': `${i * 0.08}s` }}>
                  <span className="mark" aria-hidden="true">→</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Replaces a decorative crosshair graphic that carried no
                information. This shows the actual layers of a build and who
                owns them, which is the claim the section is making. */}
            <div className="stack-diagram tilt" data-reveal="right" onPointerMove={handleTilt} onPointerLeave={resetTilt}>
              <div className="stack-diagram-head">
                <span className="stack-diagram-label">Typical build</span>
                <h3>Every layer, one team</h3>
              </div>

              <ol className="stack-layers">
                {STACK_LAYERS.map((row, i) => (
                  <li key={row.layer} className="stack-layer" data-reveal="left" style={{ '--d': `${i * 0.07}s` }}>
                    <div className="stack-layer-main">
                      <span className="stack-layer-name">{row.layer}</span>
                      <span className="stack-layer-tech">{row.tech}</span>
                    </div>
                    <span className="stack-layer-note">{row.note}</span>
                  </li>
                ))}
              </ol>

              <p className="stack-diagram-foot">
                No layer is subcontracted out — the same team writes the interface,
                the API, the queries, and the deploy pipeline.
              </p>
            </div>
          </div>
        </section>


        <section className="section-pad founder" id="founder">
          <div className="founder-grid">
            <div>
              <span className="tag founder-tag" data-reveal="left">Founder-led team</span>
              <SplitHeading text="Led by the founder. Built by the team." />
            </div>
            <div className="founder-copy" data-reveal="up" style={{ '--d': '.12s' }}>
              <p>
                Tech Yantra is led by <strong>Khushi Sharma</strong>, Founder/Partner,
                and built by an experienced in-house team. When you write to us,
                Khushi scopes your project and leads the team that designs, builds
                and answers for it after launch.
              </p>
              <p>
                That is the whole model: twelve projects shipped for nine clients,
                every layer built in-house by people who have done it before, no
                relay of freelancers between you and the work.
              </p>
              <p className="founder-sign">Khushi Sharma<span>Founder/Partner, Tech Yantra</span></p>
            </div>
          </div>
        </section>

        <section className="section-pad process" id="process">
          <div className="section-head">
            <span className="tag" data-reveal="left">How we work</span>
            <SplitHeading text="Scope. Build. Test. Ship." />
            <p data-reveal="up" style={{ '--d': '.15s' }}>Four steps, no theatre. You always know what is being built, what it costs, and what happens next.</p>
          </div>
          <ol className="process-list">
            {PROCESS.map((item, i) => (
              <li key={item.step} className="process-item" data-reveal="up" style={{ '--d': `${i * 0.09}s` }}>
                <span className="process-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="kinetic" aria-hidden="true">
          <div className="kinetic-track">
            {Array(2).fill(['TECH YANTRA', 'SOFTWARE', 'AI PRODUCTS', 'ERP', 'CRM', 'AUTOMATION']).flat().map((w, i) => (
              <span key={i} className={i % 2 ? 'outline' : 'solid'}>{w} ✦</span>
            ))}
          </div>
        </div>

        <section className="section-pad" id="pricing">
          <div className="section-head">
            <span className="tag" data-reveal="left">Engagement models</span>
            <SplitHeading text="Scoped to how you want to work." />
          </div>
          <div className="pricing-grid">
            {PRICING.map((plan, i) => (
              <div key={plan.tier} className={`price-card tilt ${plan.featured ? 'featured' : ''}`} data-reveal="up" style={{ '--d': `${i * 0.1}s` }} onPointerMove={handleTilt} onPointerLeave={resetTilt}>
                <span className="tier">{plan.tier}</span>
                <div className="amt">{plan.amt}<small>{plan.small}</small></div>
                <p className="desc">{plan.desc}</p>
                <ul>{plan.features.map(f => <li key={f}>{f}</li>)}</ul>
                <a href="#contact" className="price-btn">{plan.btn}</a>
              </div>
            ))}
          </div>
        </section>


        <section className="section-pad faq" id="faq">
          <div className="section-head">
            <span className="tag" data-reveal="left">Questions</span>
            <SplitHeading text="Before you write to us." />
          </div>
          <Faq />
        </section>

        <div className="red-wipe" aria-hidden="true" data-reveal="wipe">
          <span>Have something to build?</span>
        </div>

        <section className="section-pad" id="contact">
          <div className="contact-wrap">
            <div>
              <span className="tag" data-reveal="left">Get in touch</span>
              <SplitHeading text="Tell us what you're building." />
              <p data-reveal="up" style={{ '--d': '.15s' }}>Share a few details and you'll hear back within one business day with next steps and a rough scope.</p>
              <div className="contact-info" data-reveal="up" style={{ '--d': '.25s' }}>
                <div className="info-row">
                  <span className="label">Email</span>
                  <span className="val"><a href="mailto:info@techyantra.org">info@techyantra.org</a></span>
                </div>
                <div className="info-row">
                  <span className="label">WhatsApp</span>
                  <span className="val">
                    <a href="https://wa.me/918607492753" target="_blank" rel="noopener noreferrer">+91 86074 92753</a>
                  </span>
                </div>
                <div className="info-row">
                  <span className="label">Location</span>
                  <span className="val">Noida, India<small>Remote-first, works across time zones</small></span>
                </div>
                <div className="info-row">
                  <span className="label">Response</span>
                  <span className="val">Within 24 hours</span>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <h3>TECH YANTRA</h3>
            <p>A full-stack software studio building web, AI, ERP, and CRM products end-to-end from Noida, India.</p>
          </div>
          <div className="footer-col">
            <h5>Services</h5>
            <a href="#services">Services</a>
            <a href="#process">How we work</a>
            <a href="#founder">Our team</a>
            <a href="#faq">Questions</a>
          </div>
          <div className="footer-col">
            <h5>Company</h5>
            <Link to="/work">Work</Link>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-col">
            <h5>Contact</h5>
            <a href="mailto:info@techyantra.org">info@techyantra.org</a>
            <a href="https://wa.me/918607492753" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
        <div className="footer-giant" aria-hidden="true" data-reveal="up">
          TECH&nbsp;YANTRA
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Tech Yantra. All rights reserved.</p>
          <p>Built by Tech Yantra — instruments for modern business.</p>
        </div>
      </footer>
    </motion.div>
  );
}
