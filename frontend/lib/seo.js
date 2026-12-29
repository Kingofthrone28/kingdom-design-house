/**
 * SEO Configuration and Utilities
 * Comprehensive SEO optimization for Kingdom Design House
 */

import siteOrigin from '../data/site/origin.json';

export const seoConfig = {
  "company": {
    "name": "Kingdom Design House",
    "tagline": "Websites, business applications, and AI automation",
    "description": "Websites, business applications and AI automation for Nassau County, Long Island and NYC. Based in Freeport. Explore our work, pricing and project process.",
    "url": siteOrigin,
    "logo": "https://kingdomdesignhouse.com/images/kdh_logo.svg",
    "phone": "347.927.8846",
    "email": "info@kingdomdesignhouse.com"
  },
  "location": {
    "primary": "Freeport, Long Island, NY",
    "secondary": [
      "Nassau County, NY",
      "Long Island, NY",
      "New York City"
    ],
    "address": "Freeport, New York"
  },
  "social": {}
};

// SEO data for each page
export const pageSeoData = {
  home: {
    title: "Web Development & AI in Long Island",
    description: "Freeport-based web design and development for Long Island businesses. Explore project examples, package scope, and a consultation with KDH.",
    keywords: "AI Consulting Long Island, Web Development NYC, IT Services New York",
    canonical: "/",
    ogTitle: "Web Development & AI in Long Island",
    ogDescription: "Freeport-based web design and development for Long Island businesses. Explore project examples, package scope, and a consultation with KDH."
  },

  about: {
    title: "About Kingdom Design House",
    description: "Learn how our Long Island-based tech team builds AI, web & network solutions for businesses across NYC & beyond.",
    keywords: "Tech Company Long Island, About Us NYC, Local Web Agency NY",
    canonical: "/about/",
    ogTitle: "About Kingdom Design House",
    ogDescription: "Learn how our Long Island-based tech team builds AI, web & network solutions for businesses across NYC & beyond."
  },

  pricing: {
    title: "Pricing for Web & AI Services",
    description: "Flexible pricing for web development, AI & network solutions serving NYC and Long Island businesses.",
    keywords: "Web Design Pricing NYC, AI Consulting Cost NY, IT Service Rates Long Island",
    canonical: "/pricing/",
    ogTitle: "Pricing for Web & AI Services",
    ogDescription: "Flexible pricing for web development, AI & network solutions serving NYC and Long Island businesses."
  },

  webGroup: {
    title: "Web Design & Development in Long Island",
    description: "Websites, web design, business applications, digital marketing, and support. Based in Freeport, serving Long Island and NYC with remote delivery.",
    keywords: "Web Development Long Island, Website Design NYC, WordPress Agency NY",
    canonical: "/web-group/",
    ogTitle: "Web Design & Development in Long Island",
    ogDescription: "Websites, web design, business applications, digital marketing, and support. Based in Freeport, serving Long Island and NYC with remote delivery."
  },

  networkGroup: {
    title: "Network Design & IT Support NY",
    description: "Reliable network architecture & IT support for NY businesses. Serving Long Island & NYC since 2020.",
    keywords: "Network Design NYC, IT Support Long Island, Infrastructure Services NY",
    canonical: "/network-group/",
    ogTitle: "Network Design & IT Support NY",
    ogDescription: "Reliable network architecture & IT support for NY businesses. Serving Long Island & NYC since 2020."
  },

  aiGroup: {
    title: "AI Solutions & Automation in Long Island",
    description: "Explore AI assistants and business workflow automation from Freeport for Long Island and NYC. See the Jarvis example, scope, costs, and human handoff.",
    keywords: "AI Solutions NYC, AI Consulting Long Island, Chatbot Developer NY",
    canonical: "/ai-group/",
    ogTitle: "AI Solutions & Automation in Long Island",
    ogDescription: "Explore AI assistants and business workflow automation from Freeport for Long Island and NYC. See the Jarvis example, scope, costs, and human handoff."
  },

  services: {
    title: "Web Development & AI Automation for Long Island Businesses",
    description: "Explore websites, portals, AI workflows and business networking from KDH. Compare use cases, relevant work and the next step for your Long Island business.",
    keywords: "Tech Services Long Island, IT Consulting NY, AI Solutions NYC",
    canonical: "/services/",
    ogTitle: "Web Development & AI Automation for Long Island Businesses",
    ogDescription: "Explore websites, portals, AI workflows and business networking from KDH. Compare use cases, relevant work and the next step for your Long Island business.",
    ogImage: "/images/iin_devices_new.png"
  }
};

// Service page SEO data
export const serviceSeoData = {
  webDevelopment: {
    title: "Custom Web Development in Long Island",
    description: "Custom websites, customer portals and business applications for Nassau County, Long Island and NYC. Review KDH’s project work, integrations, scope and pricing.",
    keywords: "custom web development nyc, web development nyc, custom website development new york, long island web developer",
    canonical: "/web-group/services/web-development/",
    ogTitle: "Custom Web Development in Long Island",
    ogDescription: "Custom websites, customer portals and business applications for Nassau County, Long Island and NYC. Review KDH’s project work, integrations, scope and pricing.",
    ogImage: "/images/iin_devices_new.png"
  },
  
  webDesign: {
    title: "Web Design & Redesign in Long Island",
    description: "Review landing pages, mobile navigation, search intent and inquiry friction. Explore KDH’s design deliverables, portfolio contributions, scope and pricing.",
    keywords: "Web Design NYC, Responsive Web Design Long Island",
    canonical: "/web-group/services/web-design/",
    ogTitle: "Web Design & Redesign in Long Island",
    ogDescription: "Review landing pages, mobile navigation, search intent and inquiry friction. Explore KDH’s design deliverables, portfolio contributions, scope and pricing.",
    ogImage: "/images/design.png"
  },

  digitalMarketing: {
    title: "Technical SEO & Lead Measurement in Long Island",
    description: "Map search intent to service pages and delivered inquiries. Explore KDH’s technical SEO workflow, local entity checks, AI citation benchmarks and reporting limits.",
    keywords: "Digital Marketing NYC, SEO Agency Long Island, Local SEO New York",
    canonical: "/web-group/services/digital-marketing/",
    ogTitle: "Technical SEO & Lead Measurement in Long Island",
    ogDescription: "Map search intent to service pages and delivered inquiries. Explore KDH’s technical SEO workflow, local entity checks, AI citation benchmarks and reporting limits.",
    ogImage: "/images/seo.png"
  },

  support: {
    title: "Website Maintenance in Long Island",
    description: "Compare website maintenance for Long Island businesses: form delivery, dependencies, errors, content and integration checks, with explicit service boundaries.",
    keywords: "website support and maintenance new york, website maintenance new york, web support nyc, website care long island",
    canonical: "/web-group/services/support/",
    ogTitle: "Website Maintenance in Long Island",
    ogDescription: "Compare website maintenance for Long Island businesses: form delivery, dependencies, errors, content and integration checks, with explicit service boundaries.",
    ogImage: "/images/maintenance.png"
  },

  aiDevelopment: {
    title: "Custom AI Development in Long Island",
    description: "AI assistants and workflow integrations for Long Island and NYC businesses. Explore the Jarvis demo, approved knowledge sources, human handoff and pricing.",
    keywords: "AI App Development NYC, Automation Software NY",
    canonical: "/ai-group/services/ai-development/",
    ogTitle: "Custom AI Development in Long Island",
    ogDescription: "AI assistants and workflow integrations for Long Island and NYC businesses. Explore the Jarvis demo, approved knowledge sources, human handoff and pricing.",
    ogImage: "/images/Jarvis.png"
  },

  networkDesign: {
    title: "Network Architecture & Office Infrastructure Planning | KDH",
    description: "Plan routing, switching, Wi-Fi, VLANs and failover for a Long Island or NYC office. Review equipment reuse, architecture examples, deliverables and cost drivers.",
    keywords: "network design and implementation long island, network design and implementation nyc, network solutions for small businesses long island ny, wireless network design long island, network design nassau county, network infrastructure suffolk county",
    canonical: "/network-group/services/network-design/",
    ogTitle: "Network Architecture & Office Infrastructure Planning | KDH",
    ogDescription: "Plan routing, switching, Wi-Fi, VLANs and failover for a Long Island or NYC office. Review equipment reuse, architecture examples, deliverables and cost drivers.",
    ogImage: "/images/bg_cable.png"
  },

  networkOptimization: {
    title: "Business Wi-Fi & Network Optimization | Long Island & NYC",
    description: "Diagnose coverage, contention and capacity with baseline RF and network measurements. Compare post-change tests, speed-test limits and optimization scope.",
    keywords: "wireless infrastructure design nyc, network optimization nyc, wireless network optimization long island",
    canonical: "/network-group/services/network-optimization/",
    ogTitle: "Business Wi-Fi & Network Optimization | Long Island & NYC",
    ogDescription: "Diagnose coverage, contention and capacity with baseline RF and network measurements. Compare post-change tests, speed-test limits and optimization scope.",
    ogImage: "/images/discovery.png"
  },

  networkSupport: {
    title: "Business Network Support | Long Island & NYC",
    description: "Review router, switch and Wi-Fi support with KDH. See incident triage, DNS/DHCP checks, service-hour boundaries, vendor dependencies and monthly pricing.",
    keywords: "nyc network support, network support and maintenance ny, managed network support long island",
    canonical: "/network-group/services/network-support/",
    ogTitle: "Business Network Support | Long Island & NYC",
    ogDescription: "Review router, switch and Wi-Fi support with KDH. See incident triage, DNS/DHCP checks, service-hour boundaries, vendor dependencies and monthly pricing.",
    ogImage: "/images/maintenance.png"
  },

  aiConsulting: {
    title: "AI Consulting: Decide What to Automate | Long Island & NYC",
    description: "Compare AI with rules-based automation. Review workflows, sources, human approvals, MVP scope and operating costs before deciding what to build with KDH.",
    keywords: "AI Consulting NYC, Machine Learning NY",
    canonical: "/ai-group/services/ai-consulting/",
    ogTitle: "AI Consulting: Decide What to Automate | Long Island & NYC",
    ogDescription: "Compare AI with rules-based automation. Review workflows, sources, human approvals, MVP scope and operating costs before deciding what to build with KDH.",
    ogImage: "/images/rocket.png"
  },

  aiSupport: {
    title: "AI Assistant Support, Evaluation & Monitoring | KDH",
    description: "Review retrieval failures, unsupported answers, integrations and usage costs. Plan knowledge updates, regression evaluation and escalation for your AI assistant.",
    keywords: "ai support and maintenance, ai support nyc, ai maintenance long island, ai model monitoring new york",
    canonical: "/ai-group/services/ai-support/",
    ogTitle: "AI Assistant Support, Evaluation & Monitoring | KDH",
    ogDescription: "Review retrieval failures, unsupported answers, integrations and usage costs. Plan knowledge updates, regression evaluation and escalation for your AI assistant.",
    ogImage: "/images/AI_data.png"
  }
};

// Utility functions
export const generateSeoHead = (pageData, additionalProps = {}) => {
  const {
    title,
    description,
    keywords,
    canonical,
    ogTitle,
    ogDescription,
    structuredData,
    noindex = false
  } = { ...pageData, ...additionalProps };

  return {
    title,
    description,
    keywords,
    canonical,
    ogTitle: ogTitle || title,
    ogDescription: ogDescription || description,
    structuredData,
    noindex
  };
};

// Internal linking utility
export const generateInternalLinks = (currentPage, siteData) => {
  const links = [];
  
  // Add related service links
  if (currentPage.includes('web-group')) {
    links.push(
      { url: '/network-group/', text: 'IT Services & Networking' },
      { url: '/ai-group/', text: 'AI Solutions' },
      { url: '/pricing/', text: 'Pricing Plans' }
    );
  } else if (currentPage.includes('network-group')) {
    links.push(
      { url: '/web-group/', text: 'Web Development' },
      { url: '/ai-group/', text: 'AI Solutions' },
      { url: '/pricing/', text: 'Pricing Plans' }
    );
  } else if (currentPage.includes('ai-group')) {
    links.push(
      { url: '/web-group/', text: 'Web Development' },
      { url: '/network-group/', text: 'IT Services' },
      { url: '/pricing/', text: 'Pricing Plans' }
    );
  }

  // Add common links
  links.push(
    { url: '/about/', text: 'About Us' },
    { url: '/', text: 'Home' }
  );

  return links;
};

// Use the same publication eligibility as the build-time sitemap generator.
export const generateSitemapUrls = () => require('../data/site/publication.json')
  .filter(page => page.published && page.indexable && !page.redirect)
  .map(page => ({ url: page.path }));
