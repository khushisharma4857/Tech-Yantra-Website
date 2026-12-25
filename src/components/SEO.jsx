import { Helmet } from 'react-helmet-async';
import { SITE, SERVICES } from '../data/services';

/**
 * One JSON-LD @graph per page: the Organization (also typed as a
 * ProfessionalService so local/AI answers can place it in Delhi NCR),
 * the WebSite, this WebPage, and — when the page visibly shows them —
 * a Service node, FAQPage and breadcrumbs. FAQ schema is only emitted
 * from the exact Q&A rendered on the page; nothing is invented here.
 */
export default function SEO({
  title = 'Tech Yantra | Website, App & Software Development Company in Delhi NCR',
  description = 'Tech Yantra is a founder-led software agency in Noida, Delhi NCR building websites, mobile apps, AI products, ERP and CRM systems end-to-end with an experienced in-house team.',
  url = `${SITE.url}/`,
  type = 'website',
  faqs = null,
  service = null,
  breadcrumbs = null,
  noindex = false,
  article = null,
  howTo = null,
}) {
  const orgId = `${SITE.url}/#organization`;
  const graph = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': orgId,
      name: SITE.name,
      url: `${SITE.url}/`,
      logo: `${SITE.url}/favicon.png`,
      image: `${SITE.url}/og-image.png`,
      email: SITE.email,
      telephone: SITE.phone,
      description:
        'Founder-led software agency with an experienced in-house team building websites, mobile apps, AI products, ERP and CRM systems end-to-end.',
      founder: { '@id': `${SITE.url}/#khushi-sharma` },
      employee: { '@id': `${SITE.url}/#khushi-sharma` },
      knowsAbout: ['Website development','Mobile app development','AI product development','ERP software','School management software','CRM software','Technical SEO','AEO','GEO'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE.locality,
        addressRegion: SITE.region,
        addressCountry: SITE.country,
      },
      areaServed: [
        { '@type': 'Place', name: 'Delhi NCR' },
        { '@type': 'Country', name: 'India' },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: SITE.phone,
        email: SITE.email,
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi'],
      },
      sameAs: [SITE.instagram, SITE.linkedin],
      makesOffer: SERVICES.map(s => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.url}/services/${s.slug}` },
      })),
    },
    {
      '@type': 'Person',
      '@id': `${SITE.url}/#khushi-sharma`,
      name: 'Khushi Sharma',
      jobTitle: 'Founder/Partner',
      worksFor: { '@id': orgId },
      url: `${SITE.url}/#founder`,
      knowsAbout: ['Software agency leadership','ERP and school software','CRM systems','AI products','SEO, AEO and GEO'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      publisher: { '@id': orgId },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': orgId },
      inLanguage: 'en-IN',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.speakable'] },
      ...(article ? { datePublished: article.published, dateModified: article.updated } : {}),
    },
  ];

  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.name,
      serviceType: service.name,
      description: service.description,
      url,
      provider: { '@id': orgId },
      areaServed: [
        { '@type': 'Place', name: 'Delhi NCR' },
        { '@type': 'Country', name: 'India' },
      ],
    });
  }

  if (faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  if (breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: b.url,
      })),
    });
  }

  if (article) {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: article.headline,
      description,
      url,
      datePublished: article.published,
      dateModified: article.updated,
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      image: `${SITE.url}/og-image.png`,
      inLanguage: 'en-IN',
      mainEntityOfPage: { '@id': `${url}#webpage` },
    });
  }

  if (howTo) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: howTo.name,
      step: howTo.steps.map((st, i) => ({
        '@type': 'HowToStep', position: i + 1, name: st.name, text: st.text,
      })),
    });
  }

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={url} />

      <meta property="og:site_name" content="Tech Yantra" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE.url}/og-image.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Tech Yantra — software agency in Delhi NCR" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE.url}/og-image.png`} />
      <meta name="twitter:image:alt" content="Tech Yantra — software agency in Delhi NCR" />

      <script type="application/ld+json">
        {JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}
      </script>
    </Helmet>
  );
}
