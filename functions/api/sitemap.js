import { getPublishedArticles, countWords } from '../_lib/blog-store.js';
import portfolioRoute from '../../portfolio-route.js';

const { routeSlug: portfolioRouteSlug } = portfolioRoute;

const BASE_URL = 'https://studihome.id';
const SUPABASE_READ_TIMEOUT_MS = 3500;
const CDN_CACHE_CONTROL = 'public, s-maxage=300, stale-while-revalidate=3600';
const CONTENT_RELEASE_DATE = '2026-12-28';
const STATIC_PAGES = [
  ['/', 'daily', '1.0'],
  ['/foyer', 'daily', '0.9'],
  ['/studio-ai', 'daily', '0.9'],
  ['/balkon', 'weekly', '0.9'],
  ['/ai-video', 'weekly', '0.8'],
  ['/ai-automation', 'weekly', '0.8'],
  ['/ai-content', 'weekly', '0.8'],
  ['/ai-untuk-guru', 'weekly', '0.8'],
  ['/ai-untuk-umkm', 'weekly', '0.8'],
  ['/privasi', 'monthly', '0.5'],
  ['/ketentuan', 'monthly', '0.5']
];

const PSEO_SERVICES = ['otomasi-whatsapp', 'ai-content', 'ai-video', 'ai-chatbot', 'webapp-tanpa-coding'];
const PSEO_INDUSTRIES = ['umkm', 'sekolah', 'klinik', 'kreator', 'toko-online'];

const escapeXml = value => String(value || '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const dateOnly = value => /^\d{4}-\d{2}-\d{2}/.test(String(value || ''))
  ? String(value).slice(0, 10)
  : null;

function buildUrl(path, lastmod, changefreq, priority, image) {
  let xml = '  <url>\n';
  xml += `    <loc>${escapeXml(BASE_URL + path)}</loc>\n`;
  if (lastmod) xml += `    <lastmod>${escapeXml(lastmod)}</lastmod>\n`;
  xml += `    <changefreq>${escapeXml(changefreq)}</changefreq>\n`;
  xml += `    <priority>${escapeXml(priority)}</priority>\n`;
  if (image?.url) {
    xml += '    <image:image>\n';
    xml += `      <image:loc>${escapeXml(image.url)}</image:loc>\n`;
    if (image.title) xml += `      <image:title>${escapeXml(image.title)}</image:title>\n`;
    xml += '    </image:image>\n';
  }
  return xml + '  </url>\n';
}

function getSitemapHeaders() {
  return {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=0, must-revalidate',
    'CDN-Cache-Control': CDN_CACHE_CONTROL,
    'X-Content-Type-Options': 'nosniff'
  };
}

async function readList(base, headers, path) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), SUPABASE_READ_TIMEOUT_MS);

  try {
    const response = await fetch(`${base}/rest/v1/${path}`, {
      headers,
      signal: controller.signal
    });
    if (!response.ok) {
      console.warn('[sitemap] Supabase read failed', response.status, path);
      return [];
    }
    const body = await response.json();
    return Array.isArray(body) ? body : [];
  } catch (error) {
    const reason = error?.name === 'AbortError' ? 'timed out' : (error?.message || error);
    console.warn('[sitemap] Supabase request failed', path, reason);
    return [];
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, {
      status: 405,
      headers: { Allow: 'GET, HEAD' }
    });
  }

  const sitemapHeaders = getSitemapHeaders();
  if (request.method === 'HEAD') {
    return new Response(null, { status: 200, headers: sitemapHeaders });
  }

  const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
  const supabaseAnonKey = env.SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) {
    return new Response('Sitemap service is not configured.', {
      status: 500,
      headers: {
        ...sitemapHeaders,
        'Content-Type': 'text/plain; charset=utf-8'
      }
    });
  }

  const base = supabaseUrl.replace(/\/$/, '');
  const headers = {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${supabaseAnonKey}`,
    Accept: 'application/json'
  };
  const [creators, categories, portfolios, publishedArticles] = await Promise.all([
    readList(base, headers, 'creator_profiles?is_published=eq.true&select=id,username,display_name,avatar_url,updated_at&order=updated_at.desc&limit=5000'),
    readList(base, headers, 'ai_categories?is_active=eq.true&select=slug&order=name.asc&limit=200'),
    readList(base, headers, 'creator_portfolios?is_active=eq.true&select=id,creator_id,title,media_url,media_type,created_at&order=created_at.desc&limit=5000'),
    getPublishedArticles(env)
  ]);

  let entries = STATIC_PAGES.map(([path, freq, priority]) => buildUrl(path, CONTENT_RELEASE_DATE, freq, priority)).join('');

  // Published Balkon articles (same source as the /balkon/:slug.md Markdown
  // endpoint) so crawlers and AI engines discover every article URL directly.
  publishedArticles.filter(article => article && article.status === 'published' && String(article.slug || '').trim() && countWords(article.content) >= 200)
    .forEach(article => {
      const slug = String(article.slug).trim().toLowerCase();
      entries += buildUrl(
        `/balkon/${encodeURIComponent(slug)}`,
        dateOnly(article.updatedAt || article.createdAt),
        'monthly', '0.8',
        /^https?:\/\//i.test(article.image || '')
          ? { url: article.image, title: article.title || '' }
          : null
      );
    });
  // pSEO .md routes intentionally excluded from web XML sitemap (served via llms.txt/AI RAG)
const creatorMap = new Map();

  creators.forEach(creator => {
    const username = String(creator.username || '').trim().toLowerCase();
    if (!creator.id || !username) return;
    creatorMap.set(creator.id, username);
    entries += buildUrl(
      `/${encodeURIComponent(username)}`,
      dateOnly(creator.updated_at),
      'weekly', '0.8',
      creator.avatar_url ? { url: creator.avatar_url, title: creator.display_name || username } : null
    );
  });

  const staticRootPaths = new Set(
    STATIC_PAGES.map(([path]) => String(path || '').trim().toLowerCase())
  );

  categories.forEach(category => {
    const slug = String(category.slug || '').trim().toLowerCase();
    if (!slug) return;
    if (!/^(ai-|kursus-ai|jasa-ai|ai-untuk-)/i.test(slug)) return;

    const categoryPath = `/${slug}`;
    if (staticRootPaths.has(categoryPath)) {
      console.warn('[sitemap] category route shadowed by static route; skipped', categoryPath);
      return;
    }

    entries += buildUrl(`/${encodeURIComponent(slug)}`, null, 'weekly', '0.8');
  });

  const portfoliosByCreatorId = new Map();
  portfolios.forEach(portfolio => {
    if (!portfolio?.creator_id) return;
    const siblings = portfoliosByCreatorId.get(portfolio.creator_id) || [];
    siblings.push(portfolio);
    portfoliosByCreatorId.set(portfolio.creator_id, siblings);
  });

  portfolios.forEach(portfolio => {
    const username = creatorMap.get(portfolio.creator_id);
    const siblings = portfoliosByCreatorId.get(portfolio.creator_id) || [];
    const slug = portfolioRouteSlug(portfolio, siblings);
    if (!username || !slug) return;
    if (/-showcase-layanan(?:$|-)/i.test(slug) || /--[a-f0-9]{6,}$/i.test(slug) || /nama-karya-yang-langsung-jelas/i.test(slug)) return;
    entries += buildUrl(
      `/${encodeURIComponent(username)}/portfolio/${encodeURIComponent(slug)}`,
      dateOnly(portfolio.created_at),
      'monthly', '0.6',
      portfolio.media_type === 'image' && portfolio.media_url
        ? { url: portfolio.media_url, title: portfolio.title || '' }
        : null
    );
  });

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
    + entries
    + '</urlset>\n';

  return new Response(xml, { status: 200, headers: sitemapHeaders });
}
