import blogData from '../../blog-data.js';

const { SEED_ARTICLES = [] } = blogData || {};
const DB_TIMEOUT_MS = 1500;

export function stripHtml(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ').trim();
}

export function countWords(html) {
  const txt = stripHtml(html);
  return txt ? txt.split(/\s+/).filter(Boolean).length : 0;
}

function normalizeArticle(row) {
  if (!row) return null;
  const slug = String(row.slug || '').trim().toLowerCase();
  if (!slug) return null;
  return {
    id: String(row.id || slug),
    slug,
    title: String(row.title || '').trim(),
    excerpt: String(row.excerpt || '').trim(),
    content: String(row.content || ''),
    image: String(row.image || '').trim(),
    category: String(row.category || 'Tips & Tricks').trim(),
    tags: Array.isArray(row.tags) ? row.tags : [],
    status: String(row.status || 'draft').toLowerCase(),
    createdAt: row.created_at || row.createdAt || '2026-08-20T00:00:00Z',
    updatedAt: row.updated_at || row.updatedAt || row.created_at || row.createdAt || '2026-12-28T00:00:00Z',
    lastIndexedAt: row.last_indexed_at || null
  };
}

export async function getPublishedArticles(env) {
  const bySlug = new Map();
  for (const seed of SEED_ARTICLES) {
    const norm = normalizeArticle(seed);
    if (norm && norm.status === 'published') bySlug.set(norm.slug, norm);
  }

  const base = String(env?.SUPABASE_URL || env?.VITE_SUPABASE_URL || '').trim().replace(/\/$/, '');
  const key = String(env?.SUPABASE_ANON_KEY || env?.VITE_SUPABASE_ANON_KEY || '').trim();
  if (base && key) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), DB_TIMEOUT_MS);
    try {
      const res = await fetch(
        `${base}/rest/v1/blog_articles?status=eq.published&select=id,slug,title,excerpt,content,image,category,tags,status,created_at,updated_at,last_indexed_at&order=created_at.desc&limit=500`,
        { headers: { apikey: key, Authorization: `Bearer ${key}`, Accept: 'application/json' }, signal: controller.signal }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) {
          for (const row of rows) {
            const norm = normalizeArticle(row);
            if (norm && norm.status === 'published') bySlug.set(norm.slug, norm);
          }
        }
      }
    } catch { /* fallback aman ke SEED_ARTICLES */ }
    finally { clearTimeout(timer); }
  }

  return Array.from(bySlug.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getPublishedArticleBySlug(env, rawSlug) {
  const slug = String(rawSlug || '').trim().toLowerCase();
  if (!slug) return null;
  const list = await getPublishedArticles(env);
  return list.find(a => a.slug === slug) || null;
}
