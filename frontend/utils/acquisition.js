// Shared by browser and API handlers. Query strings never pass through wholesale.
const publication = require('../data/site/publication.json');
const SERVICES = ['web-development', 'web-design', 'digital-marketing', 'support', 'it-services', 'network-design', 'network-support', 'network-optimization', 'ai-solutions', 'ai-consulting', 'ai-development', 'ai-support', 'other'];
const CTAS = ['hero', 'homepage', 'floating', 'service-hero', 'service-footer', 'hub', 'proof', 'location', 'guide', 'healthcare', 'assistant-demo', 'chat-fallback', 'pricing'];
const ATTRIBUTION_SOURCES = ['unknown_direct', 'google', 'bing', 'chatgpt', 'perplexity', 'copilot', 'gemini', 'claude', 'linkedin', 'instagram', 'referral'];
// Only a coarse source category is retained, never the referrer URL or prompt.
const classifyReferrer = (referrer, siteHostname) => {
  try {
    const { hostname: host, protocol } = new URL(referrer);
    if (!['https:', 'http:'].includes(protocol)) return 'unknown_direct';
    const matches = domain => host === domain || host.endsWith(`.${domain}`);
    if (host === siteHostname) return 'unknown_direct';
    if (matches('chatgpt.com') || host === 'chat.openai.com') return 'chatgpt';
    if (matches('perplexity.ai')) return 'perplexity';
    if (host === 'copilot.microsoft.com') return 'copilot';
    if (host === 'gemini.google.com') return 'gemini';
    if (matches('claude.ai')) return 'claude';
    if (/(^|\.)google\.[a-z.]+$/.test(host)) return 'google';
    if (matches('bing.com')) return 'bing';
    if (matches('linkedin.com')) return 'linkedin';
    if (matches('instagram.com')) return 'instagram';
    return 'referral';
  } catch { return 'unknown_direct'; }
};
const CAMPAIGNS = ['organic-acquisition', 'web-services', 'ai-assistant', 'healthcare-websites'];
const publicPaths = new Set(publication.filter(page => page.published && page.indexable && !page.redirect).map(page => page.path));
const pick = (value, allowed) => typeof value === 'string' && allowed.includes(value) ? value : '';
const normalizePath = value => {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return '/unknown/';
  const pathname = value.split(/[?#]/)[0].replace(/\/{2,}/g, '/');
  const normalized = pathname === '/' ? '/' : `${pathname.replace(/\/$/, '')}/`;
  return publicPaths.has(normalized) ? normalized : '/unknown/';
};
const inquiryContext = (values = {}) => ({
  service: pick(values.service, SERVICES),
  cta: pick(values.cta, CTAS),
  sourcePath: values.sourcePath ? normalizePath(values.sourcePath) : '',
});
const approvedAttribution = (values = {}) => ({
  attributionSource: pick(values.attributionSource, ATTRIBUTION_SOURCES),
  attributionCampaign: pick(values.attributionCampaign, CAMPAIGNS),
  landingPath: values.landingPath ? normalizePath(values.landingPath) : '',
});
const contactHref = context => {
  const clean = inquiryContext(context);
  const query = new URLSearchParams(Object.entries(clean).filter(([, value]) => value));
  return `/contact/${query.size ? `?${query}` : ''}`;
};
const contextDescription = values => {
  const clean = { ...inquiryContext(values), ...approvedAttribution(values) };
  return Object.entries(clean).filter(([, value]) => value).map(([key, value]) => `${key}: ${value}`).join('\n');
};
module.exports = { SERVICES, CTAS, ATTRIBUTION_SOURCES, CAMPAIGNS, classifyReferrer, normalizePath, inquiryContext, approvedAttribution, contactHref, contextDescription };
