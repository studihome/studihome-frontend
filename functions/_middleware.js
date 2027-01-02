import { onRequest as markdownOnRequest } from './api/markdown.js';
import { getPublishedArticles, getPublishedArticleBySlug, countWords } from './_lib/blog-store.js';
import { normalizeDescription, renderEdgeBodyHtml } from './_lib/ssr-render.js';
import portfolioRoute from '../portfolio-route.js';

const { routeSlug: portfolioRouteSlug } = portfolioRoute;

const BASE_URL = 'https://studihome.id';
const DEFAULT_IMAGE = 'https://studihome.id/assets/logo.png';
const EDGE_DB_TIMEOUT_MS = 1200;

const STATIC_ASSET_ALIASES = new Map([
  ['/privasi', '/privacy'],
  ['/ketentuan', '/terms'],
  ['/dapur', '/dapur']
]);

const PRIVATE_ROUTE_RE = /^\/(admin|reset-password|dapur)(\/|$)/i;
const ASSET_EXT_RE = /\.(js|css|map|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|json|xml|txt|yaml|yml|xsl|webmanifest|pdf|mp4|webm)$/i;
const SPA_KNOWN_ROOTS = new Set(['products', 'kamar', 'dashboard', 'ruang-kerja', 'creator-studio', 'login', 'masuk', 'register', 'daftar']);
const SPA_NOINDEX_ROOTS = new Set(['kamar', 'dashboard', 'login', 'masuk', 'register', 'daftar']);
const CATEGORY_PREFIX_RE = /^(ai-|kursus-ai|jasa-ai|ai-untuk-)/i;

function normalizeTitle(raw, suffix = ' | Studihome', maxLen = 68) {
  const clean = String(raw || '').replace(/\s+/g, ' ').trim();
  if (!clean) return 'Studihome';
  const full = suffix && !clean.toLowerCase().endsWith(suffix.toLowerCase()) ? clean + suffix : clean;
  if (full.length <= maxLen) return full;
  const shortSuffix = ' | Studihome';
  const useSuffix = suffix.length > shortSuffix.length ? shortSuffix : suffix;
  const limit = Math.max(24, maxLen - useSuffix.length);
  const trimmed = clean.slice(0, limit).replace(/\s+\S*$/, '').replace(/[:.,–—-]+$/, '').trim();
  return (trimmed || clean.slice(0, limit)) + useSuffix;
}

const STATIC_ROUTE_SEO = {
  '/': {
    title: 'Studihome - Platform Pembelajaran Digital, Otomasi dan Agentic AI',
    description: 'Platform pembelajaran digital, produk AI, Studio AI Creator, Balkon Insights, dan simulasi CAT BKN standar resmi (cat.studihome.id) di Indonesia.',
    schemaType: 'WebPage',
    crumb: 'Beranda'
  },
  '/foyer': {
    title: 'Foyer Produk Digital & Kit Otomasi AI | Studihome',
    description: 'Katalog produk digital, perangkat ajar Kurikulum Merdeka berbasis AI, dan kit otomasi bisnis UMKM terkurasi dari Studihome.',
    schemaType: 'CollectionPage',
    crumb: 'Foyer'
  },
  '/studio-ai': {
    title: 'Studio AI — Direktori Creator & Portofolio Layanan AI | Studihome',
    description: 'Temukan creator AI terverifikasi, portofolio otomasi bisnis, video AI, dan layanan digital praktis di ekosistem Studio AI Studihome.',
    schemaType: 'CollectionPage',
    crumb: 'Studio AI'
  },
  '/balkon': {
    title: 'Balkon Insights — Artikel AI, Pendidikan & Strategi ASN | Studihome',
    description: 'Kumpulan panduan praktis Agentic AI untuk guru, otomasi konten UMKM, serta bedah kisi-kisi resmi CAT BKN CPNS & PPPK 2026/2027.',
    schemaType: 'Blog',
    crumb: 'Balkon'
  },
  '/ai-video': {
    title: 'Solusi Produksi Video AI & Konten UGC | Studihome',
    description: 'Percepat produksi video promosi, UGC, dan materi ajar visual berbasis AI untuk kreator, pendidik, dan bisnis di Indonesia.',
    schemaType: 'CollectionPage',
    crumb: 'AI Video'
  },
  '/ai-automation': {
    title: 'Otomasi Alur Kerja & Agentic AI Bisnis | Studihome',
    description: 'Bangun sistem otomasi operasional, follow-up pelanggan, dan workflow Agentic AI yang hemat waktu untuk UMKM dan instansi.',
    schemaType: 'CollectionPage',
    crumb: 'AI Automation'
  },
  '/ai-content': {
    title: 'Copywriting & Konten Pemasaran Berbasis AI | Studihome',
    description: 'Template prompt dan alur kerja pembuatan konten harian yang konsisten, terstruktur, dan berkonversi tinggi.',
    schemaType: 'CollectionPage',
    crumb: 'AI Content'
  },
  '/ai-untuk-guru': {
    title: 'AI untuk Guru & Kepala Sekolah — Kurikulum Merdeka | Studihome',
    description: 'Pangkas beban administrasi sekolah dengan perangkat ajar, Modul Ajar, asesmen, dan supervisi akademik berbasis Agentic AI.',
    schemaType: 'CollectionPage',
    crumb: 'AI untuk Guru'
  },
  '/ai-untuk-umkm': {
    title: 'AI untuk UMKM — Otomasi Konten & Penjualan | Studihome',
    description: 'Solusi praktis berbasis AI bagi UMKM untuk mempercepat konten jualan, skrip WhatsApp, dan peningkatan omzet harian.',
    schemaType: 'CollectionPage',
    crumb: 'AI untuk UMKM'
  },
  '/privasi': {
    title: 'Kebijakan Privasi | Studihome',
    description: 'Kebijakan privasi, perlindungan data pengguna, dan transparansi keamanan informasi pada ekosistem platform Studihome.',
    schemaType: 'WebPage',
    crumb: 'Privasi'
  },
  '/ketentuan': {
    title: 'Ketentuan Layanan | Studihome',
    description: 'Syarat dan ketentuan penggunaan platform pembelajaran digital, Studio AI, dan layanan ekosistem Studihome.',
    schemaType: 'WebPage',
    crumb: 'Ketentuan'
  }
};

function resolveStaticAssetTarget(pathname) {
  if (STATIC_ASSET_ALIASES.has(pathname)) return STATIC_ASSET_ALIASES.get(pathname);
  if (pathname.startsWith('/dapur/')) return '/dapur';
  return null;
}

function escapeAttr(val) {
  return String(val || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/-->/g, '--\\u003e');
}

function stripTags(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ').trim();
}

function extractFaqItems(html) {
  const parts = String(html || '').split(/<h2[^>]*>[^<]*FAQ[^<]*<\/h2>/i);
  if (parts.length < 2) return [];
  const items = [];
  const re = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = re.exec(parts[1])) !== null) {
    const q = stripTags(m[1]);
    const a = stripTags(m[2]);
    if (q && a) {
      items.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
    }
  }
  return items;
}

function buildBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem', position: idx + 1, name: item.name, item: item.url
    }))
  };
}

async function fetchSupabaseJson(env, restPath) {
  const supabaseUrl = env?.SUPABASE_URL || env?.VITE_SUPABASE_URL;
  const supabaseKey = env?.SUPABASE_ANON_KEY || env?.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), EDGE_DB_TIMEOUT_MS);
  try {
    const res = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/${restPath}`, {
      headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, Accept: 'application/json' },
      signal: controller.signal
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function resolveRouteSeo(pathname, env) {
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const lowerPath = normalizedPath.toLowerCase();

  if (STATIC_ROUTE_SEO[lowerPath]) {
    const s = STATIC_ROUTE_SEO[lowerPath];
    const canonical = lowerPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${lowerPath}`;
    const graph = [];
    if (lowerPath !== '/') {
      graph.push({
        '@type': s.schemaType, '@id': `${canonical}#webpage`, url: canonical,
        name: s.title, description: s.description,
        isPartOf: { '@id': `${BASE_URL}/#website` }, inLanguage: 'id-ID'
      });
      graph.push(buildBreadcrumb([
        { name: 'Beranda', url: `${BASE_URL}/` },
        { name: s.crumb, url: canonical }
      ]));
    }
    const edgeArticles = (lowerPath === '/' || lowerPath === '/balkon') ? await getPublishedArticles(env) : [];
    const kind = lowerPath === '/' ? 'home' : (lowerPath === '/balkon' ? 'balkon-index' : 'static');
    return {
      canonical, title: s.title, description: normalizeDescription(s.description), ogType: 'website',
      image: DEFAULT_IMAGE, alternateMd: null,
      bodyHtml: renderEdgeBodyHtml(kind, { seo: s, canonical, articles: edgeArticles }),
      schema: graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null
    };
  }

  const balkonMatch = normalizedPath.match(/^\/balkon\/([^/]+)$/i);
  if (balkonMatch) {
    const reqSlug = decodeURIComponent(balkonMatch[1]).trim().toLowerCase();
    const article = await getPublishedArticleBySlug(env, reqSlug);
    const canonical = `${BASE_URL}/balkon/${encodeURIComponent(reqSlug)}`;
    const alternateMd = `${canonical}.md`;
    if (article) {
      const img = /^https?:\/\//i.test(article.image || '') ? article.image : DEFAULT_IMAGE;
      const graph = [
        {
          '@type': 'BlogPosting', '@id': `${canonical}#article`,
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
          headline: article.title, description: article.excerpt || article.title,
          image: [img],
          datePublished: article.createdAt || '2026-08-20T00:00:00Z',
          dateModified: article.updatedAt || article.createdAt || '2026-12-28T00:00:00Z',
          inLanguage: 'id-ID',
          author: { '@id': `${BASE_URL}/#organization` },
          publisher: { '@id': `${BASE_URL}/#organization` },
          isPartOf: { '@id': `${BASE_URL}/balkon#blog` },
          articleSection: article.category || 'AI & Pendidikan',
          wordCount: countWords(article.content),
          ...(Array.isArray(article.tags) && article.tags.length ? { keywords: article.tags.join(', ') } : {}),
        },
        buildBreadcrumb([
          { name: 'Beranda', url: `${BASE_URL}/` },
          { name: 'Balkon', url: `${BASE_URL}/balkon` },
          { name: article.title, url: canonical }
        ])
      ];
      const faqItems = extractFaqItems(article.content);
      if (faqItems.length > 0) {
        graph.push({ '@type': 'FAQPage', '@id': `${canonical}#faq`, mainEntity: faqItems });
      }
      return {
        canonical, title: normalizeTitle(article.title, ' | Balkon Studihome', 68),
        description: normalizeDescription(article.excerpt || article.title), ogType: 'article',
        image: img, alternateMd,
        bodyHtml: renderEdgeBodyHtml('balkon-article', { article, canonical }),
        schema: { '@context': 'https://schema.org', '@graph': graph }
      };
    }
    return { canonical, ogType: 'article', alternateMd, schema: null };
  }

  const portfolioMatch = normalizedPath.match(/^\/([a-z0-9._-]+)\/portfolio\/([^/]+)$/i);
  if (portfolioMatch) {
    const username = decodeURIComponent(portfolioMatch[1]).trim().toLowerCase();
    const reqSlug = decodeURIComponent(portfolioMatch[2]).trim().toLowerCase();
    let canonical = `${BASE_URL}/${encodeURIComponent(username)}/portfolio/${encodeURIComponent(reqSlug)}`;
    let seo = { canonical, ogType: 'article', alternateMd: `${canonical}.md`, schema: null };

    const creators = await fetchSupabaseJson(
      env,
      `creator_profiles?username=eq.${encodeURIComponent(username)}&is_published=eq.true&select=id,username,display_name,bio,avatar_url&limit=1`
    );
    const creator = creators?.[0];
    if (creator) {
      const portfolios = await fetchSupabaseJson(
        env,
        `creator_portfolios?creator_id=eq.${encodeURIComponent(creator.id)}&is_active=eq.true&select=id,creator_id,title,description,media_url,media_type,created_at&order=created_at.desc&limit=200`
      );
      if (Array.isArray(portfolios) && portfolios.length) {
        const matched = portfolios.find(p => {
          const slug = String(portfolioRouteSlug(p, portfolios) || '').toLowerCase();
          return slug === reqSlug || String(p.id).toLowerCase() === reqSlug;
        });
        if (matched) {
          const canonicalSlug = portfolioRouteSlug(matched, portfolios);
          canonical = `${BASE_URL}/${encodeURIComponent(username)}/portfolio/${encodeURIComponent(canonicalSlug)}`;
          const desc = stripTags(matched.description || creator.bio || `Portofolio ${matched.title} oleh ${creator.display_name || username} di Studio AI Studihome.`).slice(0, 160);
          const img = matched.media_type === 'image' && /^https?:\/\//i.test(matched.media_url || '')
            ? matched.media_url
            : (/^https?:\/\//i.test(creator.avatar_url || '') ? creator.avatar_url : DEFAULT_IMAGE);
          seo = {
            canonical,
            title: normalizeTitle(`${matched.title} — ${creator.display_name || username}`, ' | Studio AI', 68),
            description: normalizeDescription(desc), ogType: 'article', image: img, alternateMd: `${canonical}.md`,
            bodyHtml: renderEdgeBodyHtml('portfolio', { creator, portfolio: matched, username, canonical }),
            schema: {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'CreativeWork', '@id': `${canonical}#work`, url: canonical,
                  name: matched.title, description: desc, image: img,
                  dateCreated: matched.created_at, inLanguage: 'id-ID',
                  creator: { '@type': 'Person', name: creator.display_name || username, url: `${BASE_URL}/${encodeURIComponent(username)}` },
                  publisher: { '@id': `${BASE_URL}/#organization` }
                },
                buildBreadcrumb([
                  { name: 'Beranda', url: `${BASE_URL}/` },
                  { name: 'Studio AI', url: `${BASE_URL}/studio-ai` },
                  { name: creator.display_name || username, url: `${BASE_URL}/${encodeURIComponent(username)}` },
                  { name: matched.title, url: canonical }
                ])
              ]
            }
          };
        }
      }
    }
    return seo;
  }

  const rootSlugMatch = normalizedPath.match(/^\/([a-z0-9._-]+)$/i);
  if (rootSlugMatch && !ASSET_EXT_RE.test(normalizedPath)) {
    const slug = decodeURIComponent(rootSlugMatch[1]).trim().toLowerCase();
    const canonical = `${BASE_URL}/${encodeURIComponent(slug)}`;
    const creators = await fetchSupabaseJson(
      env,
      `creator_profiles?username=eq.${encodeURIComponent(slug)}&is_published=eq.true&select=id,username,display_name,bio,avatar_url,updated_at&limit=1`
    );
    const creator = creators?.[0];
    if (creator) {
      const displayName = creator.display_name || slug;
      const desc = stripTags(creator.bio || `Profil dan portofolio karya AI dari ${displayName} di Studio AI Studihome.`).slice(0, 160);
      const img = /^https?:\/\//i.test(creator.avatar_url || '') ? creator.avatar_url : DEFAULT_IMAGE;
      return {
        canonical, title: normalizeTitle(`${displayName} (@${slug})`, ' | Studio AI', 68),
        description: normalizeDescription(desc), ogType: 'profile', image: img, alternateMd: `${canonical}.md`,
        bodyHtml: renderEdgeBodyHtml('creator', { creator, slug, canonical }),
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ProfilePage', '@id': `${canonical}#profile`, url: canonical,
              name: `${displayName} — Studio AI Studihome`,
              dateModified: creator.updated_at || undefined, inLanguage: 'id-ID',
              mainEntity: { '@type': 'Person', name: displayName, alternateName: `@${slug}`, description: desc, image: img, url: canonical }
            },
            buildBreadcrumb([
              { name: 'Beranda', url: `${BASE_URL}/` },
              { name: 'Studio AI', url: `${BASE_URL}/studio-ai` },
              { name: displayName, url: canonical }
            ])
          ]
        }
      };
    }
    if (SPA_KNOWN_ROOTS.has(slug)) {
      return { canonical, ogType: 'website', alternateMd: null, schema: null, noindex: SPA_NOINDEX_ROOTS.has(slug) };
    }
    if (CATEGORY_PREFIX_RE.test(slug)) {
      const label = slug.replace(/-/g, ' ').replace(/\b\w/g, m => m.toUpperCase());
      const desc = normalizeDescription(`Temukan Creator terverifikasi dan solusi ${label} untuk pendidikan, bisnis, dan UMKM di Studio AI Studihome.`);
      return {
        canonical, title: normalizeTitle(label, ' | Studio AI Studihome', 68),
        description: desc, ogType: 'website', image: DEFAULT_IMAGE, alternateMd: null,
        bodyHtml: renderEdgeBodyHtml('static', { seo: { title: `${label} — Studio AI Studihome`, description: desc }, canonical }),
        schema: { '@context': 'https://schema.org', '@graph': [buildBreadcrumb([{ name: 'Beranda', url: `${BASE_URL}/` }, { name: 'Studio AI', url: `${BASE_URL}/studio-ai` }, { name: label, url: canonical }])] }
      };
    }
    if (Array.isArray(creators)) {
      const cats = await fetchSupabaseJson(env, `ai_categories?slug=eq.${encodeURIComponent(slug)}&select=slug&limit=1`);
      if (Array.isArray(cats) && cats.length > 0) return { redirectTo: `${BASE_URL}/studio-ai` };
      if (Array.isArray(cats)) return { canonical, ogType: 'website', alternateMd: null, schema: null, status: 404, noindex: true };
    }
    return { canonical, ogType: 'website', alternateMd: null, schema: null };
  }

  return { canonical: `${BASE_URL}${encodeURI(normalizedPath)}`, ogType: 'website', alternateMd: null, schema: null };
}

function applyEdgeSeoRewriter(response, seo) {
  if (typeof HTMLRewriter === 'undefined') return response;
  try {
    let rewriter = new HTMLRewriter()
      .on('link[rel="canonical"]', { element(el) { el.setAttribute('href', seo.canonical); } })
      .on('meta[property="og:url"]', { element(el) { el.setAttribute('content', seo.canonical); } });

    if (seo.title) {
      rewriter = rewriter
        .on('title', { element(el) { el.setInnerContent(seo.title); } })
        .on('meta[property="og:title"]', { element(el) { el.setAttribute('content', seo.title); } })
        .on('meta[name="twitter:title"]', { element(el) { el.setAttribute('content', seo.title); } });
    }
    if (seo.description) {
      rewriter = rewriter
        .on('meta[name="description"]', { element(el) { el.setAttribute('content', seo.description); } })
        .on('meta[property="og:description"]', { element(el) { el.setAttribute('content', seo.description); } })
        .on('meta[name="twitter:description"]', { element(el) { el.setAttribute('content', seo.description); } });
    }
    if (seo.ogType) {
      rewriter = rewriter.on('meta[property="og:type"]', { element(el) { el.setAttribute('content', seo.ogType); } });
    }
    if (seo.image) {
      rewriter = rewriter
        .on('meta[property="og:image"]', { element(el) { el.setAttribute('content', seo.image); } })
        .on('meta[name="twitter:image"]', { element(el) { el.setAttribute('content', seo.image); } });
    }
    if (seo.alternateMd || seo.schema) {
      rewriter = rewriter.on('head', {
        element(el) {
          if (seo.alternateMd) {
            el.append(`\n<link rel="alternate" type="text/markdown" href="${escapeAttr(seo.alternateMd)}">`, { html: true });
          }
          if (seo.schema) {
            el.append(`\n<script id="edge-route-schema" type="application/ld+json">${safeJsonLd(seo.schema)}<\/script>`, { html: true });
          }
        }
      });
    }
    if (seo.bodyHtml) {
      rewriter = rewriter.on('main#main-content', {
        element(el) { el.setInnerContent(seo.bodyHtml, { html: true }); }
      });
    }
    return rewriter.transform(response);
  } catch {
    return response;
  }
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;
  const hostname = url.hostname.toLowerCase();
  const isPagesDev = hostname.endsWith('.pages.dev');

  // 0. Canonical host 301 redirect (www -> apex) & legacy duplicate Balkon slug
  if ((request.method === 'GET' || request.method === 'HEAD') && !pathname.startsWith('/api/')) {
    if (hostname === 'www.studihome.id') {
      return Response.redirect(`${BASE_URL}${pathname}${url.search}`, 301);
    }
    if (/^\/balkon\/tembus-passing-grade-cpns/i.test(pathname)) {
      return Response.redirect(`${BASE_URL}/balkon/strategi-lolos-cpns-pppk-kisi-kisi-cat-studihome`, 301);
    }
  }

  // 1. Canonical 301 redirects (/blog/* -> /balkon/* & trailing slash normalization)
  if ((request.method === 'GET' || request.method === 'HEAD') && !pathname.startsWith('/api/') && !pathname.startsWith('//')) {
    if (pathname === '/blog' || pathname === '/blog/') {
      return Response.redirect(`${url.origin}/balkon`, 301);
    }
    if (pathname.startsWith('/blog/')) {
      const target = pathname.replace(/^\/blog\//i, '/balkon/').replace(/\/+$/, '');
      return Response.redirect(`${url.origin}${target}`, 301);
    }
    if (pathname.length > 1 && pathname.endsWith('/') && !ASSET_EXT_RE.test(pathname)) {
      return Response.redirect(`${url.origin}${pathname.slice(0, -1)}${url.search}`, 301);
    }
  }

  // 2. RAG Markdown endpoints (.md) + canonical Link header to HTML companion
  if (!pathname.startsWith('/api/') && /\.md$/i.test(pathname)) {
    const rawPath = pathname.replace(/^\/+|\/+$/g, '').replace(/\.md$/i, '');
    const rewrittenUrl = new URL('/api/markdown', url.origin);
    rewrittenUrl.searchParams.set('path', rawPath);
    const mdRes = await markdownOnRequest({
      ...context,
      request: new Request(rewrittenUrl.toString(), { method: request.method, headers: request.headers })
    });
    if (mdRes.ok && rawPath && !rawPath.startsWith('solusi/')) {
      const headers = new Headers(mdRes.headers);
      headers.append('Link', `<${BASE_URL}/${rawPath}>; rel="canonical"`);
      return new Response(request.method === 'HEAD' ? null : mdRes.body, { status: mdRes.status, headers });
    }
    return mdRes;
  }

  // 3. Static HTML aliases (/privasi, /ketentuan, /dapur)
  const assetTarget = resolveStaticAssetTarget(pathname);
  if (assetTarget && (request.method === 'GET' || request.method === 'HEAD')) {
    const targetUrl = new URL(assetTarget, url.origin);
    const assetRes = await env.ASSETS.fetch(new Request(targetUrl.toString(), { method: 'GET', redirect: 'follow' }));
    const headers = new Headers(assetRes.headers);
    if (PRIVATE_ROUTE_RE.test(pathname) || isPagesDev) {
      headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    } else if (assetRes.ok) {
      headers.set('Link', `<${BASE_URL}${pathname.toLowerCase()}>; rel="canonical"`);
    }
    const baseRes = new Response(request.method === 'HEAD' ? null : assetRes.body, {
      status: assetRes.ok ? 200 : assetRes.status, headers
    });
    if (request.method === 'GET' && assetRes.ok && !PRIVATE_ROUTE_RE.test(pathname)) {
      const seo = await resolveRouteSeo(pathname, env);
      return applyEdgeSeoRewriter(baseRes, seo);
    }
    return baseRes;
  }

  // 4. Default HTML routes + Edge SEO/GEO injection
  const response = await context.next();
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) return response;

  if (PRIVATE_ROUTE_RE.test(pathname)) {
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    return new Response(request.method === 'HEAD' ? null : response.body, { status: response.status, headers });
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') return response;

  try {
    const seo = await resolveRouteSeo(pathname, env);
    if (seo.redirectTo) return Response.redirect(seo.redirectTo, 301);
    const headers = new Headers(response.headers);
    const links = [`<${seo.canonical}>; rel="canonical"`];
    if (seo.alternateMd) links.push(`<${seo.alternateMd}>; rel="alternate"; type="text/markdown"`);
    headers.set('Link', links.join(', '));
    if (/^\/[^/]+\/portfolio\/.*(?:-showcase-layanan(?:$|-)|--[a-f0-9]{6,}$|nama-karya-yang-langsung-jelas)/i.test(pathname) || pathname.includes('*')) {
      headers.set('X-Robots-Tag', 'noindex, follow');
    }
    if (isPagesDev) headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    else if (seo.noindex) headers.set('X-Robots-Tag', 'noindex, follow');
    const wrapped = new Response(request.method === 'HEAD' ? null : response.body, { status: seo.status || response.status, headers });
    return request.method === 'HEAD' ? wrapped : applyEdgeSeoRewriter(wrapped, seo);
  } catch {
    return response;
  }
}
