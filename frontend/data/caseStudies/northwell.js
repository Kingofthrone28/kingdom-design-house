export const northwellData = {
  seo: {
    title: 'Northwell Health Professional Experience | Kingdom Design House',
    description: 'Northwells primary digital presence — the site patients use to find doctors, explore services, book appointments, and navigate a 23-hospital system. Information architecture, and design direction for northwell.edu end-to-end, built on the enterprise design system, replacing dozens of disconnected hospital sites with a single experience that reflected Northwells clinical reputation for the first time.',
    canonical: '/case-studies/northwell/',
    keywords: 'case study, Northwell Health, healthcare UX, web development, patient experience, Find a Doctor, design system',
    ogImage: '/images/northwell_edu.jpg'
  },
  hero: {
    eyebrow: 'Professional employment experience · Software Engineer',
    title: [{ text: 'Northwell' }, { text: 'Health', accent: true }],
    copy: 'Turning a complex healthcare education ecosystem into a clear, human-centered digital experience.',
    link: { label: 'Explore the story', href: '#story', icon: '↓' }
  },
  projectDetails: [
    { label: 'Employer', value: 'Northwell Health' },
    { label: 'Industry', value: 'Healthcare · Education' },
    { label: 'Services', value: 'Strategy · UX/UI · Development' },
    { label: 'Relationship', value: 'Professional employment · Not a KDH agency engagement' }
  ],
  opportunity: {
    sectionLabel: '01 / The opportunity',
    heading: [
      [{ text: 'Healthcare is complex.' }],
      [{ text: 'Finding answers ' }, { text: 'shouldn’t be.', emphasis: true }]
    ],
    lead: 'Northwell needed a digital experience that could serve a broad audience without sacrificing depth, trust, or clarity.',
    paragraphs: [
      'Our video demo below showcases Northwells primary digital presence — the site patients use to find doctors, explore services, book appointments, and navigate a 23-hospital system. Information architecture, and design direction for northwell.edu end-to-end, built on the enterprise design system, replacing dozens of disconnected hospital sites with a single experience that reflected Northwells clinical reputation for the first time. The Result, a 5× drop in content creation costs, and northwell.edu as the single front door for 23 hospitals and 750+ outpatient facilities.',
      'They are the standard the brand and digital experience had to match. Northwells average CMS star rating rose from 2.2 to 3.8 and the share of its hospitals meeting national quality benchmarks went from 42% to 92%. The system won the American Hospital Associations Quest for Quality Prize in 2018, and North Shore University Hospital earned the Healthgrades Patient Safety Excellence Award four years running (2019–2022).',
    ]
  },
  video: {
    src: '/videos/northwell_edu.mp4',
    poster: '/images/northwell_edu.jpg',
    autoplay: true,
    loop: true,
    muted: true,
    controls: true,
    playsInline: true,
    preload: 'metadata'
  },
  approach: {
    sectionLabel: '02 / Engineering approach',
    heading: [[{ text: 'Designed around' }], [{ text: 'real human needs.' }]],
    pillars: [
      { number: '01', title: 'Make complexity feel simple', body: 'We reorganized dense education content around the questions people actually ask, creating shorter paths to high-value information.' },
      { number: '02', title: 'Design for every screen', body: 'A flexible system keeps navigation, reading, and discovery clear from a hospital workstation to a phone in a waiting room.' },
      { number: '03', title: 'Build trust into the details', body: 'Accessible type, confident hierarchy, and predictable interaction patterns help every visitor move forward with clarity.' }
    ]
  },
  experience: {
    sectionLabel: '03 / The experience',
    heading: [[{ text: 'One clear system.' }], [{ text: 'Every device.', emphasis: true }]],
    description: 'Northwell had 37 independently operating properties prior, each with its own website, visual language, and no shared standards. We help led the creation of the enterprise design system that unified all of them: a single component library, visual language, and content architecture spanning digital across all search engine platforms. This went well past a style guide — it became the operating infrastructure for a full-scale brand transformation. The result: a 5× reduction in content creation costs and a consistent brand experience across one of the largest health systems on the East Coast.',
    features: ['Focused information architecture', 'Accessible interaction patterns', 'Responsive modular components'],
    devicePreview: {
      src: '/images/northwell_trans.png',
      alt: 'Northwell Health responsive digital experience shown across desktop and mobile devices'
    }
  }
};
