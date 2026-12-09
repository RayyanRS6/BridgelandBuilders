/**
 * Generates every static SEO/AEO artefact from one source of truth:
 *   public/robots.txt    — one rule group for every crawler (AI crawlers welcome)
 *   public/sitemap.xml   — every indexable route and published post, with lastmod
 *   public/feed.xml      — RSS 2.0 feed of the published blog posts
 *   public/llms.txt      — concise site map for AI answer engines
 *   public/llms-full.txt — fuller context (services, service area, FAQs, quick
 *                          answers from cost guides, service pages and posts,
 *                          articles)
 *   index.html           — sitewide JSON-LD injected between markers
 *   prerender-routes.json
 *   src/data/entityFacts.generated.js — two siteConfig.js dates for /about-us
 *
 * Headers and redirects live in vercel.json (redirects are generated from
 * src/data/redirects.js by `npm run redirects`).
 *
 * The route list comes from src/data/head.js SITE_ROUTES: PAGE_SEO (static
 * pages), live service pages (src/data/services.js), live cost guides,
 * published community pages, case studies and videos, and published blog
 * posts. Draft pages are never prerendered or listed.
 */
import { existsSync, writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { EXPERIENCE_YEARS, OFFICE_HOURS_TEXT, PROJECT_COUNT, REPLY_TIME } from '../src/data/facts.js';
import { SITE_FAQS } from '../src/data/faqs.js';
import { LIVE_COST_GUIDES, PUBLISHED_POSTS, SITE_ROUTES } from '../src/data/head.js';
import { LIVE_SERVICE_PAGES, PROJECTS } from '../src/data/projects.js';
import {
  SITE_URL,
  SITE_NAME,
  SITE_PHONE,
  BUSINESS,
  SERVICE_AREA_NAMES,
  SERVICE_AREA_STATEMENT,
  SOCIAL_PROFILES,
  BBB_ACCREDITED_SINCE,
  BBB_PROFILE_URL,
  GBP,
  REVIEW_STATS,
} from '../src/data/siteConfig.js';
import { COST_HUB_PATH, NOINDEX_ROUTES, PAGE_SEO, buildOrganizationGraph, isoWinnipeg, organizationRef } from '../src/data/seo.js';
import { stripInline } from '../src/lib/inlineText.js';

const PUBLIC = new URL('../public/', import.meta.url);
const out = (name, body) => writeFileSync(new URL(name, PUBLIC), body);
mkdirSync(PUBLIC, { recursive: true });

/* ---------------------------------------------------------------- routes */
// Indexable routes go in the sitemap; noindex routes (ad landing page, SMS
// opt-in page) are still prerendered. lastmod is each page's own `updated`.
const routeOf = new Map(SITE_ROUTES.map((route) => [route.path, route]));
const INDEXABLE = SITE_ROUTES.filter((route) => !route.noindex);
const NOINDEX_PAGES = [
  ...new Set([...NOINDEX_ROUTES.filter((path) => routeOf.has(path)), ...SITE_ROUTES.filter((r) => r.noindex).map((r) => r.path)]),
];
const PAGES = INDEXABLE.filter((route) => route.kind !== 'post');
const POSTS = PUBLISHED_POSTS.filter((post) => routeOf.has(`/blog/${post.slug}`));

const urls = INDEXABLE.map((route) => ({ path: route.path, lastmod: route.lastmod }));
const missingLastmod = urls.filter((u) => !u.lastmod).map((u) => u.path);
if (missingLastmod.length) {
  console.error(`[seo] no updated date for: ${missingLastmod.join(', ')}`);
  process.exit(1);
}

/* --------------------------------------------------------------- sitemap */
// No changefreq/priority (ignored by Google). No image entries on purpose:
// plan §13 keeps the image sitemap for owned job photos used with the
// client's consent. Stock photos and the generated blog title cards are not
// listed, even though the blog images are now self-hosted.
// lastmod is the page's `updated` date as an ISO 8601 date-time at midnight
// in Winnipeg with that day's offset (2026-10-23T00:00:00-05:00), the form
// Bing asks for. The value is still only the `updated` date: no time of day
// is claimed, and the audit and IndexNow compare the date part.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
    .map((u) => `  <url>
    <loc>${esc(`${SITE_URL}${u.path}`)}</loc>
    <lastmod>${esc(isoWinnipeg(u.lastmod))}</lastmod>
  </url>`)
    .join('\n')}
</urlset>
`);

/** The newest `updated` date in the sitemap (YYYY-MM-DD): the llms files' "Last updated". */
const LAST_UPDATED = urls.map((u) => String(u.lastmod).slice(0, 10)).sort().pop();

/* ------------------------------------------------------------------ feed */
// RSS 2.0 feed of the published posts, newest first, for feed readers and for
// Bing (which takes feeds for URL discovery). Linked from every page's <head>
// (index.html). Dates are the posts' own: pubDate is each post's `date`, and
// lastBuildDate the newest post `date` or `updated`, so the file only changes
// when a post does. RFC 822 dates at midnight in Winnipeg.
const FEED_TITLE = 'Bridgeland Builders renovation guides';
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** '2026-10-23' -> 'Fri, 23 Oct 2026 00:00:00 -0500'. */
function rfc822(date) {
  const [year, month, day] = String(date).slice(0, 10).split('-').map(Number);
  const offset = (/([+-]\d{2}):(\d{2})$/.exec(isoWinnipeg(String(date).slice(0, 10)) || '') || []).slice(1).join('') || '+0000';
  const weekday = DAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  return `${weekday}, ${String(day).padStart(2, '0')} ${MONTHS[month - 1]} ${year} 00:00:00 ${offset}`;
}
const feedPosts = PUBLISHED_POSTS.filter((post) => routeOf.has(`/blog/${post.slug}`) && !routeOf.get(`/blog/${post.slug}`).noindex);
const feedBuilt = feedPosts
  .flatMap((post) => [post.date, post.updated])
  .filter((date) => /^\d{4}-\d{2}-\d{2}/.test(String(date || '')))
  .map((date) => String(date).slice(0, 10))
  .sort()
  .pop();
const feedItems = feedPosts.map((post) => {
  const link = `${SITE_URL}/blog/${post.slug}`;
  const description = stripInline(post.metaDescription || post.excerpt || post.answer || '').replace(/\s+/g, ' ').trim();
  return `    <item>
      <title>${esc(post.title)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="true">${esc(link)}</guid>
      <pubDate>${rfc822(post.date)}</pubDate>
${post.category ? `      <category>${esc(post.category)}</category>\n` : ''}      <description>${esc(description)}</description>
    </item>`;
});
out('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(FEED_TITLE)}</title>
    <link>${esc(`${SITE_URL}/blog`)}</link>
    <atom:link href="${esc(`${SITE_URL}/feed.xml`)}" rel="self" type="application/rss+xml" />
    <description>${esc((PAGE_SEO['/blog'] && PAGE_SEO['/blog'].description) || FEED_TITLE)}</description>
    <language>en-CA</language>
${feedBuilt ? `    <lastBuildDate>${rfc822(feedBuilt)}</lastBuildDate>\n` : ''}${feedItems.join('\n')}
  </channel>
</rss>
`);

/* ---------------------------------------------- dates for the /about-us page */
// /about-us shows the Google rating's as-of month and the BBB accreditation
// month. siteConfig.js ships in the entry chunk of every page, which is at its
// JavaScript budget, and a page reading REVIEW_STATS.asOf or
// BBB_ACCREDITED_SINCE from it would add them there. So the two values are
// copied into a module that only /about-us imports (written only on change).
const ENTITY_FACTS = new URL('../src/data/entityFacts.generated.js', import.meta.url);
const entityFacts = `// Generated by scripts/build-seo-files.mjs from src/data/siteConfig.js
// (REVIEW_STATS.asOf, BBB_ACCREDITED_SINCE): do not edit, change siteConfig.js.
// Only /about-us imports this, so the two dates stay out of the entry chunk
// that siteConfig.js ships in.
export const REVIEW_STATS_AS_OF = ${JSON.stringify((REVIEW_STATS && REVIEW_STATS.asOf) || null)};
export const BBB_ACCREDITED_SINCE = ${JSON.stringify(BBB_ACCREDITED_SINCE || null)};
`;
if (!existsSync(ENTITY_FACTS) || readFileSync(ENTITY_FACTS, 'utf8') !== entityFacts) writeFileSync(ENTITY_FACTS, entityFacts);

/* ---------------------------------------------------------------- robots */
// One group for every crawler. Search engines and AI search/answer engines
// are all allowed on purpose: being quotable in ChatGPT/Claude/Perplexity
// answers is part of the AEO work. The agents are listed for reference only;
// a separate group per agent would replace the * rules for that agent.
const AI_AGENTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended',
  'Amazonbot', 'meta-externalagent', 'FacebookBot', 'Bytespider', 'CCBot', 'cohere-ai',
  'DuckAssistBot', 'MistralAI-User', 'YouBot', 'Diffbot',
];
const agentComment = [];
for (let i = 0; i < AI_AGENTS.length; i += 7) agentComment.push(`#   ${AI_AGENTS.slice(i, i + 7).join(', ')}`);

out('robots.txt', `# ${SITE_NAME} — ${SITE_URL}
# Search engines and AI assistants / answer engines are welcome to read and
# cite this site. AI crawlers covered by the rule below include:
${agentComment.join('\n')}
User-agent: *
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`);

/* ---------------------------------------------------- shared llms content */
// Page copy may carry inline markup ([label](/path), **bold**): the llms files
// take its plain text (stripInline), as the JSON-LD does.
// Live service pages only (registry order), with each page's own description.
const serviceLines = LIVE_SERVICE_PAGES.map(
  ({ service, content }) => `- [${service.navLabel}](${SITE_URL}${service.path}): ${stripInline(content.seo.description)}`
).join('\n');

// Indexable pages only; a page that is not live (e.g. the cost hub before its
// data is signed off) is simply left out.
const keyPage = (label, path, description) => {
  const route = routeOf.get(path);
  return route && !route.noindex
    ? `- [${label}](${SITE_URL}${path}): ${stripInline(description || route.head.description)}`
    : null;
};

const keyPages = [
  keyPage('Home', '/'),
  keyPage('About us', '/about-us'),
  keyPage('All services', '/services'),
  keyPage('Renovation costs in Winnipeg', COST_HUB_PATH),
  keyPage('Service areas', '/service-areas'),
  keyPage('Our process', '/our-process'),
  // The /projects photos are design ideas, not Bridgeland jobs: say so, so no
  // answer engine presents them as the company's own work.
  keyPage('Projects', '/projects', 'Design-idea (inspiration) photos for each type of renovation; not photos of Bridgeland jobs.'),
  keyPage('FAQs', '/faqs'),
  keyPage('Contact', '/contact-us'),
  keyPage('Instant quote', '/instant-quote'),
  keyPage('Book online', '/book-online'),
  keyPage('Blog', '/blog'),
  keyPage('Editorial policy', '/editorial-policy'),
].filter(Boolean).join('\n');

// Live cost guides other than the hub (the hub is a key page).
const costLines = LIVE_COST_GUIDES.filter((guide) => guide.path !== COST_HUB_PATH && routeOf.has(guide.path))
  .map((guide) => `- [${(guide.seo && guide.seo.title ? guide.seo.title.split(' | ')[0] : guide.path)}](${SITE_URL}${guide.path}): ${stripInline(guide.seo && guide.seo.description)}`)
  .join('\n');

const articleLines = POSTS.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${stripInline(p.excerpt)}`).join('\n');

const PROFILE_LABELS = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  x: 'X (Twitter)',
  homestars: 'HomeStars (listed under the legal name)',
};
// "Bridgeland Builders is the trading name of …", for the llms files: some
// listings (HomeStars) show only the legal name.
const legalNameLine = BUSINESS.legalName && BUSINESS.legalName !== SITE_NAME
  ? `${SITE_NAME} is the trading name of ${BUSINESS.legalName}, a Manitoba company.`
  : null;
const profileLines = [
  GBP && GBP.mapsUrl ? ['Google Maps (Google Business Profile)', GBP.mapsUrl] : null,
  ...Object.entries(SOCIAL_PROFILES || {}).map(([key, url]) => (url ? [PROFILE_LABELS[key] || key, url] : null)),
  BBB_PROFILE_URL ? ['Better Business Bureau', BBB_PROFILE_URL] : null,
]
  .filter(Boolean)
  .map(([label, url]) => `- ${label}: ${url}`)
  .join('\n');

// The Google rating (REVIEW_STATS, read from the live profile, with the date it
// was read) and the BBB accreditation (BBB_ACCREDITED_SINCE), as plain text:
// never rating markup, never the BBB letter grade.
const reviewCount = REVIEW_STATS && REVIEW_STATS.count;
const ratingLine = reviewCount > 0 && GBP && GBP.mapsUrl
  ? `Google rating: ${Number(REVIEW_STATS.rating).toFixed(1)} out of 5 from ${reviewCount} ${reviewCount === 1 ? 'review' : 'reviews'}, as of ${REVIEW_STATS.asOf} (${GBP.mapsUrl})`
  : null;
const bbbLine = BBB_ACCREDITED_SINCE && BBB_PROFILE_URL
  ? `Better Business Bureau: BBB Accredited Business since ${BBB_ACCREDITED_SINCE} (${BBB_PROFILE_URL})`
  : null;
const reputationLines = [ratingLine, bbbLine].filter(Boolean).map((line) => `- ${line}`).join('\n');
const reputationHeading = bbbLine ? 'Ratings and accreditation' : 'Ratings';
const lastUpdatedLine = LAST_UPDATED ? `Last updated: ${LAST_UPDATED}` : null;

// Sections are joined with one blank line; empty sections are dropped.
const doc = (...sections) => `${sections.filter(Boolean).join('\n\n')}\n`;

/* ------------------------------------------------------------- llms.txt */
// The blockquote is the entity description: BUSINESS.shortDescription, the
// one sentence every listing and summary reuses.
out('llms.txt', doc(
  `# ${SITE_NAME}`,
  `> ${BUSINESS.shortDescription || BUSINESS.description} Phone: ${SITE_PHONE}. ${SERVICE_AREA_STATEMENT}`,
  BUSINESS.disambiguatingDescription,
  legalNameLine,
  lastUpdatedLine,
  // Experience and project count confirmed by the owner 2026-10-13 (O-2).
  `${SITE_NAME} is a service-area renovation and construction contractor based in Winnipeg, Manitoba,
with over ${EXPERIENCE_YEARS} years of combined experience and more than ${PROJECT_COUNT} completed projects. Quotes are free and
written, every project starts with a free on-site visit, and permits and inspections are coordinated
with the City of Winnipeg or the local municipality when a project requires them.`,
  `## Services\n${serviceLines}`,
  `## Key pages\n${keyPages}`,
  costLines && `## Renovation cost guides\n${costLines}`,
  articleLines && `## Articles\n${articleLines}`,
  `## Contact
- Phone: ${SITE_PHONE}
- Email: ${BUSINESS.email}
- Office hours: ${OFFICE_HOURS_TEXT}
- Reply time: within ${REPLY_TIME}
- Location: Winnipeg, Manitoba, Canada
- Service area: ${SERVICE_AREA_STATEMENT}
- Quote requests (instant price estimator): ${SITE_URL}/instant-quote
- Book a free on-site visit: ${SITE_URL}/book-online
- Contact form: ${SITE_URL}/contact-us`,
  reputationLines && `## ${reputationHeading}\n${reputationLines}`,
  profileLines && `## Profiles\n${profileLines}`,
));

/* --------------------------------------------------------- llms-full.txt */
// The site's own question-and-answer set: the FAQ page plus every service
// page's FAQs, word for word as they appear on the site. An answer's
// paragraphs (a blank line in `a`) are joined into one line.
const qa = (faqs) =>
  faqs.map((f) => `**Q: ${stripInline(f.q)}**\nA: ${stripInline(f.a).replace(/\s*\n\s*/g, ' ')}`).join('\n\n');

// PROJECTS = live service pages' content, each with its `path`.
const navLabelFor = new Map(LIVE_SERVICE_PAGES.map(({ service }) => [service.path, service.navLabel]));
// Live, indexable cost guides (hub first), for the full reference.
const liveCostGuides = LIVE_COST_GUIDES.filter((guide) => routeOf.has(guide.path) && !routeOf.get(guide.path).noindex);
const costGuideTitle = (guide) => (guide.seo && guide.seo.title ? guide.seo.title.split(' | ')[0] : guide.path);
const fullCostLines = [
  keyPage('Renovation costs in Winnipeg', COST_HUB_PATH),
  costLines,
].filter(Boolean).join('\n');
const faqBlocks = [
  SITE_FAQS.length ? `### General questions\n${SITE_URL}/faqs\n\n${qa(SITE_FAQS)}` : null,
  ...PROJECTS.filter((p) => p.faqs && p.faqs.length).map((project) => {
    const heading = navLabelFor.get(project.path) || project.breadcrumb || project.slug;
    return `### ${heading}\n${SITE_URL}${project.path}\n\n${qa(project.faqs)}`;
  }),
  ...liveCostGuides.filter((guide) => guide.faqs && guide.faqs.length).map(
    (guide) => `### ${costGuideTitle(guide)}\n${SITE_URL}${guide.path}\n\n${qa(guide.faqs)}`
  ),
].filter(Boolean);

// Inline markup in post text (src/components/RichBody.jsx renderInline) as
// plain text: [label](/path) -> "label (https://site/path)", external links
// keep their own URL, **bold** loses its asterisks.
const plainText = (text) =>
  String(text || '')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (all, label, href) => `${label} (${href.startsWith('/') ? `${SITE_URL}${href}` : href})`)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .trim();

// Each published post's hand-written "Quick answer" (blog-raw `answer`, shown
// above the article body), word for word. Posts without one are left out.
// Before them: each live cost guide's quick answer (it leads with the price
// range) and each service page's answer-first "What's included" paragraph
// (`includes.desc`), also word for word as the page shows them.
const answeredPosts = POSTS.filter((post) => String(post.answer || '').trim());
const answeredCostGuides = liveCostGuides.filter((guide) => String(guide.answer || '').trim());
const answeredServices = PROJECTS.filter((p) => p.includes && String(p.includes.desc || '').trim());
const quickAnswers = [
  ...answeredCostGuides.map((guide) => `### ${costGuideTitle(guide)}\n${SITE_URL}${guide.path}\n${plainText(guide.answer)}`),
  ...answeredServices.map((p) => `### ${stripInline(p.includes.title || navLabelFor.get(p.path) || p.slug)}\n${SITE_URL}${p.path}\n${plainText(p.includes.desc)}`),
  ...answeredPosts.map((post) => `### ${post.title}\n${SITE_URL}/blog/${post.slug}\n${plainText(post.answer)}`),
].join('\n\n');

out('llms-full.txt', doc(
  `# ${SITE_NAME} — full reference`,
  `> ${BUSINESS.shortDescription || BUSINESS.description}`,
  BUSINESS.disambiguatingDescription,
  legalNameLine,
  lastUpdatedLine,
  // Office hours, reply time, experience and project count: src/data/facts.js.
  `Phone: ${SITE_PHONE} · Email: ${BUSINESS.email} · Winnipeg, Manitoba, Canada · Free written quotes · Office hours: ${OFFICE_HOURS_TEXT} · Replies within ${REPLY_TIME} · Over ${EXPERIENCE_YEARS} years combined experience · More than ${PROJECT_COUNT} projects completed`,
  `## Services offered\n${serviceLines}`,
  `## Service area\n${SERVICE_AREA_STATEMENT}\n\nCommunities: ${SERVICE_AREA_NAMES.join(', ')}`,
  BUSINESS.knowsAbout && BUSINESS.knowsAbout.length &&
    `## Expertise\n${BUSINESS.knowsAbout.map((k) => `- ${k}`).join('\n')}`,
  reputationLines && `## ${reputationHeading}\n${reputationLines}`,
  profileLines && `## Profiles\n${profileLines}`,
  fullCostLines && `## Renovation cost guides\n${fullCostLines}`,
  faqBlocks.length && `## Frequently asked questions\n\n${faqBlocks.join('\n\n')}`,
  quickAnswers && `## Quick answers\n\n${quickAnswers}`,
  articleLines && `## Articles\n${articleLines}`,
));

/* --------------------------------------------- sitewide JSON-LD in index */
const indexUrl = new URL('../index.html', import.meta.url);
let html = readFileSync(indexUrl, 'utf8');
// The business node as its own top-level block, then the rest (WebSite) in a
// @graph: simple checkers read only a block's top-level "@type", so a business
// inside @graph looked like no local business schema at all. Same nodes and
// @ids as one @graph would have.
const [businessNode, ...otherNodes] = buildOrganizationGraph();
if (!businessNode || businessNode['@id'] !== organizationRef['@id']) {
  throw new Error('build-seo-files: buildOrganizationGraph() must return the business node first');
}
const jsonLdScripts = [
  { '@context': 'https://schema.org', ...businessNode },
  { '@context': 'https://schema.org', '@graph': otherNodes },
].map((data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`);
// A replacer function, not a string: in a replacement string "$$" means "$",
// which turned priceRange "$$" into "$".
html = html.replace(
  /<!-- seo:jsonld:start -->[\s\S]*?<!-- seo:jsonld:end -->/,
  () => `<!-- seo:jsonld:start -->\n  ${jsonLdScripts.join('\n  ')}\n  <!-- seo:jsonld:end -->`
);
writeFileSync(indexUrl, html);

/* ------------------------------------------------------ prerender routes */
// Every sitemap URL plus the noindex pages (ad landing page, SMS opt-in page).
// Those stay out of the sitemap but still need real HTML: on Vercel a route
// with no prerendered file is served as a 404.
const prerenderRoutes = [...new Set([...urls.map((u) => u.path), ...NOINDEX_PAGES])];
writeFileSync(new URL('../prerender-routes.json', import.meta.url), JSON.stringify(prerenderRoutes, null, 2));

console.log(`sitemap: ${urls.length} urls (${PAGES.length} pages, ${POSTS.length} posts), lastmod as date-times`);
console.log(`feed.xml: ${feedItems.length} posts`);
console.log(`noindex (prerendered, not in sitemap): ${NOINDEX_PAGES.join(', ') || 'none'}`);
console.log(`prerender-routes.json: ${prerenderRoutes.length} routes`);
console.log('robots: one group for all crawlers (Disallow: /api/)');
console.log(`llms.txt + llms-full.txt written (${faqBlocks.length} FAQ blocks, quick answers: ${answeredCostGuides.length} cost guides, ${answeredServices.length} services, ${answeredPosts.length} posts)`);
console.log('sitewide JSON-LD injected into index.html');
