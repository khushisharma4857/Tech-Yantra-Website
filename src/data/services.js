// Single source of truth for service pages, sitemap/prerender metadata and
// structured data. Copy rule: answer first, facts only — every claim here
// traces to work already shown on the homepage or /work. No invented
// prices, timelines, ratings or client results.
export const SITE = {
  name: 'Tech Yantra',
  url: 'https://techyantra.org',
  email: 'techyantraa@gmail.com',
  phone: '+91-86074-92753',
  phoneDisplay: '+91 86074 92753',
  locality: 'Noida',
  region: 'Delhi NCR',
  country: 'IN',
  instagram: 'https://www.instagram.com/techyantra1/',
  linkedin: 'https://www.linkedin.com/company/tech-yantra-software-agency',
};

export const SERVICES = [
  {
    slug: 'website-development',
    num: '01',
    name: 'Website Development',
    title: 'Website Development Company in Delhi NCR | Tech Yantra',
    description:
      'Tech Yantra builds fast, SEO-ready business websites and web platforms in Delhi NCR — React and Next.js, designed, built and deployed end-to-end by an experienced in-house team.',
    h1: 'Website development that loads fast and ranks.',
    intro:
      'Tech Yantra is a software agency based in Noida, Delhi NCR, that designs and builds business websites and web platforms end-to-end. Every site is built for speed and search visibility from day one — semantic markup, clean metadata and performance budgets are part of the build, not a later add-on.',
    includes: [
      'Business and marketing websites that explain what you sell in seconds',
      'Full SaaS web applications with login, dashboards and payments-ready architecture',
      'React, Next.js and MERN-stack builds with one codebase across pages',
      'Technical SEO foundations: metadata, sitemap, structured data, fast loads',
      'WhatsApp and enquiry flows wired into the pages where visitors decide',
    ],
    proof: 'Recent web work includes an industrial manufacturer site with SEO, GEO and WhatsApp automation delivered as one engagement.',
    faqs: [
      { q: 'How much does a website cost at Tech Yantra?', a: 'Projects are fixed-scope and quoted after a scoping conversation, so the price and timeline are known before work starts. There is no per-page rate card because scope decides the effort.' },
      { q: 'Will my website be SEO-ready?', a: 'Yes. Titles, descriptions, canonical URLs, sitemap, structured data and fast loading are built in from day one, and ongoing SEO and GEO work is available as its own service.' },
      { q: 'Can you redesign my existing website?', a: 'Yes. We review the current site first, keep what works, and rebuild what is slow, unclear or hard to update — with the new version previewed before it goes live.' },
    ],
  },
  {
    slug: 'mobile-app-development',
    num: '02',
    name: 'Mobile App Development',
    title: 'Mobile App Development Company in Delhi NCR | Tech Yantra',
    description:
      'Cross-platform mobile apps by Tech Yantra, Noida, Delhi NCR — one codebase shared with your web product, so features ship once instead of twice.',
    h1: 'Mobile apps that share one codebase with your web product.',
    intro:
      'Tech Yantra builds cross-platform mobile apps for businesses in Delhi NCR and remotely across India. The app shares its codebase and backend with your web product, so a feature is built once and ships everywhere — lower cost, fewer bugs, one team answerable for the whole system.',
    includes: [
      'Customer-facing apps for bookings, orders, accounts and notifications',
      'Internal team apps for field work, attendance and approvals',
      'Shared backend and API with your website or admin dashboard',
      'Push notifications and WhatsApp follow-ups where they help retention',
      'QA and E2E test coverage as part of delivery, not an extra',
    ],
    proof: 'The same team builds the web platform, the app and the API behind both, so there is no relay between vendors when something breaks.',
    faqs: [
      { q: 'Do you build Android and iOS apps?', a: 'Yes — cross-platform builds cover Android and iOS from one codebase, which keeps cost and maintenance down compared with two native builds.' },
      { q: 'Can the app connect to my existing website or CRM?', a: 'Yes. We build or extend the API layer so the app, website and CRM read from one system of record instead of three copies of the same data.' },
      { q: 'How is an app project priced?', a: 'Fixed scope, quoted after a scoping conversation. Ongoing feature work after launch runs on a monthly retainer.' },
    ],
  },
  {
    slug: 'ai-product-development',
    num: '03',
    name: 'AI Product Development',
    title: 'AI Product & Automation Development | Tech Yantra, Delhi NCR',
    description:
      'Tech Yantra builds LLM-powered products and AI automation — email assistants, chat tools, document analysis — on Gemini and Claude APIs, for businesses in Delhi NCR and beyond.',
    h1: 'AI products built around your workflow, not a demo.',
    intro:
      'Tech Yantra builds AI products and automation for businesses that have a real workflow to speed up: email triage and drafting, customer chat, document and resume analysis, and internal assistants. Products are built on Gemini and Claude APIs and shipped as production software with login, data controls and monitoring.',
    includes: [
      'AI email assistants that draft, triage and send on the user\u2019s behalf',
      'Chat assistants trained on your business content and policies',
      'Document, resume and enquiry analysis with structured outputs',
      'AI features added to an existing web or mobile product',
      'Human-in-the-loop controls where a person must approve before sending',
    ],
    proof: 'YantraMail AI, our flagship SaaS, combines Google OAuth, the Gmail API and Gemini AI to draft, triage and send email for its users.',
    faqs: [
      { q: 'Can you add AI to my existing product?', a: 'Yes. AI features — automation, generation, analysis — can be added to an existing web or mobile product, not only new builds.' },
      { q: 'Which AI models do you build on?', a: 'Gemini and Claude APIs, chosen per use case for cost, speed and output quality. The product keeps working if a model is swapped later.' },
      { q: 'Is my business data safe in an AI tool?', a: 'Access is scoped per user with proper authentication, and sensitive actions like sending email can require human approval. Data handling is agreed in scope before the build starts.' },
    ],
  },
  {
    slug: 'erp-software-development',
    num: '04',
    name: 'ERP Software Development',
    title: 'ERP & School Management Software Development | Tech Yantra',
    description:
      'Custom ERP software by Tech Yantra, Delhi NCR — school management systems, inventory and workflow tools tailored to how your team actually works.',
    h1: 'ERP software shaped around how your team works.',
    intro:
      'Tech Yantra builds custom ERP systems for schools and businesses in Delhi NCR and across India: admissions, attendance, fees, inventory, records and approvals in one dashboard. Instead of bending your process to fit off-the-shelf software, the system is scoped around your actual workflow and built by an experienced in-house team.',
    includes: [
      'School management software: admissions, attendance, fees, results and parent notices',
      'Inventory, billing and stock workflows for trading and manufacturing teams',
      'Role-based dashboards for owners, staff and parents or customers',
      'WhatsApp notifications for fees, attendance and important updates',
      'Reports that replace the spreadsheets your team maintains by hand',
    ],
    proof: 'Our school management ERP puts attendance, fees and academic records in one dashboard, replacing spreadsheets across departments.',
    faqs: [
      { q: 'Do you build software for schools?', a: 'Yes. School systems cover admissions, class-wise attendance, fee tracking and reminders, results and notices to parents — designed to stay simple for staff who are not technical.' },
      { q: 'Can an ERP match our existing process?', a: 'That is the point of custom ERP. We scope your current workflow first, then build the screens and approvals around it instead of forcing a generic template.' },
      { q: 'How long does an ERP build take?', a: 'It depends on scope, so the timeline is fixed in the quote after scoping. Work is shown as it ships, not only at the end.' },
    ],
  },
  {
    slug: 'crm-software-development',
    num: '05',
    name: 'CRM Software Development',
    title: 'CRM Software Development Company in Delhi NCR | Tech Yantra',
    description:
      'Custom CRM and CLM software by Tech Yantra — client records, pipelines, follow-up automation and contract lifecycle in one system of record.',
    h1: 'CRM software your team will actually keep updated.',
    intro:
      'Tech Yantra builds custom CRM and CLM (contract lifecycle) tools for clinics, bureaus and service businesses in Delhi NCR. Client records, enquiry pipelines, follow-ups and renewals live in one system of record, shaped around how your team sells and delivers — not around a generic sales template.',
    includes: [
      'Enquiry and lead pipelines with stages that match your sales process',
      'Client, patient or member records with full history in one place',
      'Follow-up reminders and WhatsApp automation so leads do not go cold',
      'Contract, renewal and payment tracking for CLM workflows',
      'Owner dashboards: pipeline value, conversions and pending follow-ups',
    ],
    proof: 'Shipped CRM work includes a dental practice CRM with patient records and follow-up automation, and a custom CRM for a marriage bureau business.',
    faqs: [
      { q: 'Why custom CRM instead of an off-the-shelf tool?', a: 'When your process does not fit a generic pipeline — clinic appointments, matrimonial profiles, contract renewals — a custom CRM matches the work and removes per-seat licence creep as the team grows.' },
      { q: 'Can the CRM send WhatsApp follow-ups?', a: 'Yes. Reminder and follow-up messages can be automated over WhatsApp and email, with staff approval where you want a human check first.' },
      { q: 'Can you migrate our existing data?', a: 'Yes. Existing spreadsheets and exports are cleaned and imported during the build so the team starts with its real records, not an empty system.' },
    ],
  },
  {
    slug: 'seo-geo-services',
    num: '06',
    name: 'SEO & GEO Services',
    title: 'SEO, AEO & GEO Services in Delhi NCR | Tech Yantra',
    description:
      'Technical SEO, AEO and GEO by Tech Yantra — get found on Google and inside AI answers like ChatGPT, Gemini and AI Overviews, with schema, llms.txt and answer-ready content.',
    h1: 'Get found on Google — and inside AI answers.',
    intro:
      'Tech Yantra provides technical SEO, AEO (answer engine optimization) and GEO (generative engine optimization) for businesses in Delhi NCR. That means the unglamorous foundations done properly — crawlable pages, metadata, structured data, sitemaps — plus answer-ready content so AI tools like ChatGPT, Gemini and Google AI Overviews can quote your business correctly.',
    includes: [
      'Technical SEO audit and fixes: indexing, canonicals, speed, metadata',
      'Service and location pages written answer-first for search and AI',
      'Structured data: Organization, Service, FAQ and breadcrumb schema',
      'llms.txt and AI-crawler access so answer engines can read your site',
      'Google Business Profile and local search setup guidance',
    ],
    proof: 'SEO and GEO were delivered as part of a manufacturer engagement alongside the website, WhatsApp automation and CLM software.',
    faqs: [
      { q: 'What is GEO and AEO?', a: 'GEO (generative engine optimization) and AEO (answer engine optimization) make your business easy for AI tools — ChatGPT, Gemini, Perplexity, AI Overviews — to find, understand and cite in answers, alongside classic Google rankings.' },
      { q: 'Can you guarantee the top rank on Google?', a: 'No honest agency can guarantee a specific rank. We build the technical and content foundation that rankings depend on, and tell you plainly which off-site steps — reviews, listings, links — you need to do alongside.' },
      { q: 'Do you fix SEO on a website you did not build?', a: 'Yes. We audit the current site, fix what is blocking indexing and answers, and preview changes before they go live.' },
    ],
  },
];

export const HOME_FAQS = [
  { q: 'Who will actually build my product?', a: 'Our in-house team. Tech Yantra is founder-led: Khushi scopes your project and leads the experienced team that designs, builds and ships it. There are no account managers or subcontracted layers in between.' },
  { q: 'What do you build?', a: 'Web platforms, mobile apps, AI products, ERP systems, CRM/CLM tools, and technical SEO/GEO. Recent work includes an AI email assistant, a QA platform, and school and clinic management systems.' },
  { q: 'How is a project priced?', a: 'Projects are fixed-scope and quoted after a scoping conversation, so the price is known before work starts. Ongoing work runs on a monthly retainer, and consulting is hourly with no minimum commitment.' },
  { q: 'Where are you based?', a: 'Noida, in Delhi NCR, India, working remote-first across time zones. Most communication happens over WhatsApp and email, and you can expect a reply within one business day.' },
  { q: 'Can you add AI to an existing product?', a: 'Yes. AI features — automation, generation, analysis — are built on Gemini and Claude APIs and can be added to an existing web or mobile product, not only new builds.' },
  { q: 'Do you build software for schools?', a: 'Yes. Our school management ERP covers admissions, attendance, fees and academic records in one dashboard, with notices and reminders reaching parents over WhatsApp.' },
  { q: 'How do I start a project with Tech Yantra?', a: 'Message us on WhatsApp at +91 86074 92753 or email techyantraa@gmail.com with what you are building. You will hear back within one business day with next steps and a rough scope.' },
];
