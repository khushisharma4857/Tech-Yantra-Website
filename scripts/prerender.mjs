// Build-time prerender for crawlers that do not run JavaScript
// (most AI answer engines, social scrapers, some search bots).
// For every route we emit dist/<route>/index.html: the SPA shell with
// that route's title/description/canonical/OG, the same JSON-LD graph
// the React SEO component renders, and the page's real text content
// inside #root. React replaces #root on boot, so visitors see the
// normal app; crawlers see a complete, honest page.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { SERVICES, HOME_FAQS, SITE } from '../src/data/services.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function graph({ title, description, url, service = null, faqs = null, breadcrumbs = null }) {
  const orgId = `${SITE.url}/#organization`;
  const nodes = [
    {
      '@type': ['Organization', 'ProfessionalService'], '@id': orgId, name: SITE.name,
      url: `${SITE.url}/`, logo: `${SITE.url}/favicon.png`, image: `${SITE.url}/og-image.png`,
      email: SITE.email, telephone: SITE.phone,
      description: 'Founder-led software agency with an experienced in-house team building websites, mobile apps, AI products, ERP and CRM systems end-to-end.',
      founder: { '@type': 'Person', name: 'Khushi Sharma', jobTitle: 'Founder/Partner' },
      address: { '@type': 'PostalAddress', addressLocality: SITE.locality, addressRegion: SITE.region, addressCountry: SITE.country },
      areaServed: [{ '@type': 'Place', name: 'Delhi NCR' }, { '@type': 'Country', name: 'India' }],
      contactPoint: { '@type': 'ContactPoint', telephone: SITE.phone, email: SITE.email, contactType: 'sales', areaServed: 'IN', availableLanguage: ['en', 'hi'] },
      sameAs: [SITE.instagram],
      makesOffer: SERVICES.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.url}/services/${s.slug}` } })),
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, publisher: { '@id': orgId }, inLanguage: 'en-IN' },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': orgId }, inLanguage: 'en-IN' },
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
  return { '@context': 'https://schema.org', '@graph': nodes };
}

const faqHtml = faqs => `<h2>Common questions</h2>` + faqs.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');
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
  html = html.replace('</head>', `${ld}</head>`);
  html = html.replace('<div id="root"></div>', `<div id="root"><main>${route.body}</main></div>`);
  const dir = route.path === '/' ? 'dist' : `dist${route.path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
  console.log('prerendered', route.path);
}

// Brand images are stored as base64 text (assets-b64/) so they survive
// text-only pushes; decode the real binaries into dist here.
for (const name of ['favicon.png', 'apple-touch-icon.png', 'og-image.png', 'favicon.ico']) {
  const b64 = readFileSync(`assets-b64/${name}.b64`, 'utf8').replace(/\s/g, '');
  writeFileSync(`dist/${name}`, Buffer.from(b64, 'base64'));
  console.log('decoded', name);
}
