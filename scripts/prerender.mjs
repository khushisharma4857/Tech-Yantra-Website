// Build-time prerender for crawlers that do not run JavaScript
// (most AI answer engines, social scrapers, some search bots).
// For every route we emit dist/<route>/index.html: the SPA shell with
// that route's title/description/canonical/OG, the same JSON-LD graph
// the React SEO component renders, and the page's real text content
// inside #root. React replaces #root on boot, so visitors see the
// normal app; crawlers see a complete, honest page.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { SERVICES, HOME_FAQS, SITE } from '../src/data/services.js';
import { ALL_FAQS, FAQ_GROUPS, GUIDES, START_STEPS } from '../src/data/guides.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function graph({ title, description, url, service = null, faqs = null, breadcrumbs = null, article = null, howTo = null }) {
  const orgId = `${SITE.url}/#organization`;
  const nodes = [
    {
      '@type': ['Organization', 'ProfessionalService'], '@id': orgId, name: SITE.name,
      url: `${SITE.url}/`, logo: `${SITE.url}/favicon.png`, image: `${SITE.url}/og-image.png`,
      email: SITE.email, telephone: SITE.phone,
      description: 'Founder-led software agency with an experienced in-house team building websites, mobile apps, AI products, ERP and CRM systems end-to-end.',
      founder: { '@id': `${SITE.url}/#khushi-sharma` }, employee: { '@id': `${SITE.url}/#khushi-sharma` }, knowsAbout: ['Website development','Mobile app development','AI product development','ERP software','School management software','CRM software','Technical SEO','AEO','GEO'],
      address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressRegion: SITE.region, addressCountry: SITE.country },
      areaServed: [{ '@type': 'Place', name: 'Delhi NCR' }, { '@type': 'Country', name: 'India' }],
      contactPoint: { '@type': 'ContactPoint', telephone: SITE.phone, email: SITE.email, contactType: 'sales', areaServed: 'IN', availableLanguage: ['en', 'hi'] },
      sameAs: [SITE.instagram, SITE.linkedin],
      makesOffer: SERVICES.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.url}/services/${s.slug}` } })),
    },
    { '@type': 'Person', '@id': `${SITE.url}/#khushi-sharma`, name: 'Khushi Sharma', jobTitle: 'Founder/Partner', worksFor: { '@id': orgId }, url: `${SITE.url}/#founder`, knowsAbout: ['Software agency leadership','ERP and school software','CRM systems','AI products','SEO, AEO and GEO'] },
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, publisher: { '@id': orgId }, inLanguage: 'en-IN' },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': orgId }, inLanguage: 'en-IN', speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.speakable'] }, ...(article ? { datePublished: article.published, dateModified: article.updated } : {}) },
  ];
  if (service) nodes.push({
    '@type': 'Service', '@id': `${url}#service`, name: service.name, serviceType: service.name,
    description: service.description, url, provider: { '@id': orgId },
    areaServed: [{ '@type': 'Place', name: 'Delhi NCR' }, { '@type': 'Country', name: 'India' }],
  });
  if (faqs?.length) nodes.push({
    '@type': 'FAQPage', '@id': `${url}#faq`,
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  });
  if (breadcrumbs?.length) nodes.push({
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: b.url })),
  });
  if (article) nodes.push({
    '@type': 'Article', '@id': `${url}#article`, headline: article.headline, description, url,
    datePublished: article.published, dateModified: article.updated,
    author: { '@id': orgId }, publisher: { '@id': orgId }, image: `${SITE.url}/og-image.png`,
    inLanguage: 'en-IN', mainEntityOfPage: { '@id': `${url}#webpage` },
  });
  if (howTo) nodes.push({
    '@type': 'HowTo', '@id': `${url}#howto`, name: howTo.name,
    step: howTo.steps.map((st, i) => ({ '@type': 'HowToStep', position: i + 1, name: st.name, text: st.text })),
  });
  return { '@context': 'https://schema.org', '@graph': nodes };
}

const faqHtml = faqs => `<h2>Common questions</h2>` + faqs.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');
const stepsHtml = howTo => `<h2>${esc(howTo.name)}</h2><ol>${howTo.steps.map(st => `<li><h3>${esc(st.name)}</h3><p>${esc(st.text)}</p></li>`).join('')}</ol>`;
const guideBody = g => `<h1>${esc(g.h1)}</h1><p class="speakable">${esc(g.intro)}</p>` +
  g.sections.map(sec => `<h2>${esc(sec.h)}</h2>` + sec.paras.map(t => `<p>${esc(t)}</p>`).join('') +
    (sec.bullets ? `<ul>${sec.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : '') +
    (sec.table ? `<table><thead><tr>${sec.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map(r => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table>` : '')
  ).join('') +
  (g.steps ? stepsHtml(g.steps) : '') + faqHtml(g.faqs) +
  `<p>Related: ${g.relatedServices.map(slug => { const sv = SERVICES.find(x => x.slug === slug); return `<a href="/services/${slug}">${esc(sv.name)}</a>`; }).join(' · ')} · <a href="/faq">All FAQs</a> · <a href="/guides">All guides</a></p>`;
const contactHtml = `<p>Contact Tech Yantra: <a href="mailto:${SITE.email}">${SITE.email}</a> · WhatsApp ${SITE.phoneDisplay} · Noida, Delhi NCR, India.</p>`;

const routes = [
  {
    path: '/', title: 'Tech Yantra | Website, App & Software Development Company in Delhi NCR',
    description: 'Tech Yantra is a founder-led software agency in Noida, Delhi NCR building websites, mobile apps, AI products, ERP and CRM systems end-to-end with an experienced in-house team.',
    faqs: HOME_FAQS,
    body: `<h1>Instruments for precision-built business.</h1>
<p>Tech Yantra designs and ships production software — web platforms, AI products, ERP and CRM systems — engineered end-to-end by an experienced in-house team in Delhi NCR, not a relay of freelancers. Led by Khushi Sharma, Founder/Partner. Twelve projects shipped for nine clients, every layer built in-house.</p>
<h2>What we build</h2><ul>${SERVICES.map(s => `<li><a href="/services/${s.slug}">${esc(s.name)}</a> — ${esc(s.description)}</li>`).join('')}</ul>
<h2>How we work</h2><p>Scope, build, test, ship. Projects are fixed-scope and quoted before code is written, QA and E2E testing are part of delivery, and projects include 30 days of post-launch support.</p>
${faqHtml(HOME_FAQS)}${contactHtml}`,
  },
  {
    path: '/services', title: 'Software Development Services in Delhi NCR | Tech Yantra',
    description: 'Tech Yantra services: website development, mobile apps, AI products, ERP and school software, CRM systems, and SEO/GEO — built end-to-end in Noida, Delhi NCR.',
    breadcrumbs: [{ name: 'Home', url: `${SITE.url}/` }, { name: 'Services', url: `${SITE.url}/services` }],
    body: `<h1>Six disciplines, one experienced team.</h1>
<p>Tech Yantra is a founder-led software agency in Noida, Delhi NCR.</p>
<ul>${SERVICES.map(s => `<li><a href="/services/${s.slug}">${esc(s.name)}</a> — ${esc(s.description)}</li>`).join('')}</ul>${contactHtml}`,
  },
  {
    path: '/work', title: 'Recent Work & Portfolio | Tech Yantra, Delhi NCR',
    description: 'Shipped work by Tech Yantra: YantraMail AI, TestCart AI, school management ERP, dental CRM and custom business software built end-to-end in Delhi NCR.',
    breadcrumbs: [{ name: 'Home', url: `${SITE.url}/` }, { name: 'Work', url: `${SITE.url}/work` }],
    body: `<h1>Products shipped, not mockups.</h1>
<p>Each build was scoped, engineered and deployed end-to-end in-house by our Delhi NCR team.</p>
<ul>
<li>YantraMail AI — MERN-stack email assistant with Google OAuth, Gmail API and Gemini AI.</li>
<li>TestCart AI — e-commerce storefront with QA suite, AI-generated test cases and Playwright E2E.</li>
<li>School Management ERP — attendance, fees and academic records in one dashboard.</li>
<li>Dental Practice CRM — patient records, appointment pipelines and follow-up automation.</li>
<li>Ashnoor Machine Tools — industrial manufacturer site with SEO, GEO, WhatsApp automation and CLM.</li>
<li>Gupta Ji Marriage Bureau — custom software with a CRM tailored to its matrimonial business.</li>
</ul>${contactHtml}`,
  },
  ...SERVICES.map(s => ({
    path: `/services/${s.slug}`, title: s.title, description: s.description, service: s, faqs: s.faqs,
    breadcrumbs: [
      { name: 'Home', url: `${SITE.url}/` },
      { name: 'Services', url: `${SITE.url}/services` },
      { name: s.name, url: `${SITE.url}/services/${s.slug}` },
    ],
    body: `<h1>${esc(s.h1)}</h1><p>${esc(s.intro)}</p>
<h2>What is included</h2><ul>${s.includes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
<p>${esc(s.proof)}</p>${faqHtml(s.faqs)}${contactHtml}`,
  })),
  {
    path: '/faq', title: 'Software Development FAQ: Cost, Timelines, CRM vs ERP | Tech Yantra',
    description: 'Straight answers from Tech Yantra, Delhi NCR: how to choose a software agency, what website, app and school ERP builds cost, website vs app, CRM vs ERP, maintenance, SEO/AEO/GEO.',
    faqs: ALL_FAQS, howTo: { name: 'How to start a project with Tech Yantra', steps: START_STEPS },
    breadcrumbs: [{ name: 'Home', url: `${SITE.url}/` }, { name: 'FAQ', url: `${SITE.url}/faq` }],
    body: `<h1>Questions people ask before building software.</h1>
<p class="speakable">Tech Yantra is a founder-led software agency in Noida, Delhi NCR, with an experienced in-house team building websites, mobile apps, AI products, ERP and CRM systems. Straight answers on choosing an agency, cost, timelines, website vs app, CRM vs ERP, maintenance and getting found on Google and inside AI answers.</p>` +
      FAQ_GROUPS.map(g => `<h2>${esc(g.heading)}</h2>` + g.faqs.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')).join('') +
      stepsHtml({ name: 'How to start a project with Tech Yantra', steps: START_STEPS }) + contactHtml,
  },
  {
    path: '/guides', title: 'Guides: School Software, Website Cost, CRM vs ERP | Tech Yantra',
    description: 'Practical guides from Tech Yantra, Delhi NCR — choosing school management software, what decides website development cost in India, and CRM vs ERP for small business.',
    breadcrumbs: [{ name: 'Home', url: `${SITE.url}/` }, { name: 'Guides', url: `${SITE.url}/guides` }],
    body: `<h1>Guides for people buying software.</h1>
<p class="speakable">Written from shipped work by Tech Yantra's experienced in-house team in Delhi NCR.</p>
<ul>${GUIDES.map(g => `<li><a href="/guides/${g.slug}">${esc(g.h1)}</a> — ${esc(g.description)}</li>`).join('')}</ul>${contactHtml}`,
  },
  ...GUIDES.map(g => ({
    path: `/guides/${g.slug}`, title: g.title, description: g.description, faqs: g.faqs,
    howTo: g.steps || null,
    article: { headline: g.h1, published: g.updated, updated: g.updated },
    breadcrumbs: [
      { name: 'Home', url: `${SITE.url}/` },
      { name: 'Guides', url: `${SITE.url}/guides` },
      { name: g.h1, url: `${SITE.url}/guides/${g.slug}` },
    ],
    body: guideBody(g) + contactHtml,
  })),
];

const shell = readFileSync('dist/index.html', 'utf8');
for (const route of routes) {
  const url = route.path === '/' ? `${SITE.url}/` : `${SITE.url}${route.path}`;
  let html = shell
    .replace(/<title>.*?<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(route.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(route.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(route.description)}$2`);
  const ld = `<script type="application/ld+json">${JSON.stringify(graph({ ...route, url }))}</script>`;
  if (route.article) html = html.replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="article" />');
  html = html.replace('</head>', `${ld}</head>`);
  html = html.replace('<div id="root"></div>', `<div id="root"><main>${route.body}</main></div>`);
  const dir = route.path === '/' ? 'dist' : `dist${route.path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
  console.log('prerendered', route.path);
}

// Branded 404: Vercel serves dist/404.html with a real 404 status for
// unknown URLs (no catch-all rewrite), so crawlers never see a soft-404.
{
  let html = shell
    .replace(/<title>.*?<\/title>/, '<title>404 — Page Not Found | Tech Yantra</title>')
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, '$1The page you are looking for does not exist.$2')
    .replace('<meta name="robots" content="index, follow, max-image-preview:large" />', '<meta name="robots" content="noindex" />');
  html = html.replace('<div id="root"></div>', `<div id="root"><main><p>404</p><h1>Signal lost</h1><p>We couldn't find the page you're looking for. It may have been moved or deleted.</p><p><a href="/">Return to home</a> · <a href="/services">Services</a> · <a href="/work">Recent work</a></p>${contactHtml}</main></div>`);
  writeFileSync('dist/404.html', html);
  console.log('prerendered /404');
}

// Brand images are stored as base64 text (assets-b64/) so they survive
// text-only pushes; decode the real binaries into dist here.
for (const name of ['favicon.png', 'apple-touch-icon.png', 'og-image.png', 'favicon.ico']) {
  const b64 = readFileSync(`assets-b64/${name}.b64`, 'utf8').replace(/\s/g, '');
  writeFileSync(`dist/${name}`, Buffer.from(b64, 'base64'));
  console.log('decoded', name);
}
