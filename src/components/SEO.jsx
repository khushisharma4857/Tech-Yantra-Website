import { Helmet } from 'react-helmet-async';

export default function SEO({ 
  title = "Tech Yantra | Full-Stack Software Studio", 
  description = "Instruments for precision-built business. We design and ship production software — web platforms, AI products, ERP and CRM systems.", 
  keywords = "software studio, full-stack development, Tech Yantra, AI products, ERP, CRM, MERN stack, Next.js, web development, India",
  url = "https://techyantra.org/",
  type = "website",
  schemaType = "Organization",
  schemaDescription = "Founder-led software studio with an experienced in-house team building web, AI, ERP, and CRM products end-to-end.",
  isCollection = false
}) {
  // The studio is an Organization, not a SoftwareApplication — the old
  // schema described the homepage as an app, which misleads search/AI
  // answers about what Tech Yantra is.
  const schema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    "name": "Tech Yantra",
    "description": schemaDescription,
    "url": url,
    "email": "info@techyantra.org",
    "telephone": "+91-86074-92753",
    "founder": { "@type": "Person", "name": "Khushi Sharma", "jobTitle": "Founder/Partner" },
    "address": { "@type": "PostalAddress", "addressLocality": "Noida", "addressCountry": "IN" },
    ...(isCollection ? { "@type": "CollectionPage", "name": title } : {})
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content="https://techyantra.org/og-image.png" />
      
      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://techyantra.org/og-image.png" />

      <link rel="canonical" href={url} />
      
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}
