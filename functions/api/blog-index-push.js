import { getPublishedArticleBySlug, countWords } from '../_lib/blog-store.js';

const HOST = 'studihome.id';
const EXPECTED_KEY = 'a383b6cbcb704c04bf1dcb60f201d1af';
const INDEXNOW_URL = 'https://api.indexnow.org/indexnow';
const WEBSUB_HUB = 'https://pubsubhubbub.appspot.com/';
const MIN_WORDS = 250;
const COOLDOWN_MS = 10 * 60 * 1000;

const json = (status, body, extra = {}) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extra }
});

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json(405, { error: 'Method Not Allowed' }, { Allow: 'POST' });

  const auth = String(request.headers.get('authorization') || '').trim();
  if (!auth.startsWith('Bearer ') || auth.length < 20 || auth.length > 4096) {
    return json(401, { error: 'Admin authentication required.' });
  }

  const supabaseUrl = String(env.SUPABASE_URL || env.VITE_SUPABASE_URL || '').trim().replace(/\/$/, '');
  const anonKey = String(env.SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY || '').trim();
  const indexNowKey = String(env.INDEXNOW_KEY || '').trim();
  if (!supabaseUrl || !anonKey) return json(503, { error: 'Supabase not configured.' });

  // 1. Verifikasi ketat admin via RPC public.is_admin()
  const adminCheck = await fetch(`${supabaseUrl}/rest/v1/rpc/is_admin`, {
    method: 'POST',
    headers: { apikey: anonKey, Authorization: auth, 'Content-Type': 'application/json' },
    body: '{}'
  });
  const isAdmin = adminCheck.ok ? await adminCheck.json().catch(() => false) : false;
  if (isAdmin !== true) return json(403, { error: 'Admin privilege required.' });

  let payload;
  try { payload = await request.json(); } catch { return json(400, { error: 'Invalid JSON.' }); }
  const slug = String(payload?.slug || '').trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return json(400, { error: 'Invalid article slug.' });

  // 2. Anti-Thin-Content & Cooldown Gate (10 menit)
  const article = await getPublishedArticleBySlug(env, slug);
  if (!article) return json(404, { error: 'Published article not found.' });
  const words = countWords(article.content);
  if (words < MIN_WORDS || !article.excerpt) {
    return json(422, { error: `Artikel terlalu tipis (${words} kata; minimal ${MIN_WORDS} kata + excerpt).` });
  }
  if (article.lastIndexedAt && (Date.now() - new Date(article.lastIndexedAt).getTime()) < COOLDOWN_MS) {
    return json(429, { error: 'Cooldown aktif (10 menit per slug) untuk mencegah spam crawl.' });
  }

  const urlList = [
    `https://${HOST}/balkon/${slug}`,
    `https://${HOST}/balkon/${slug}.md`,
    `https://${HOST}/balkon`,
    `https://${HOST}/rss.xml`,
    `https://${HOST}/llms.txt`
  ];

  // 3. Push paralel: IndexNow (Bing/ChatGPT/Perplexity) + WebSub (Google RSS)
  const results = { indexNow: 'skipped', webSub: 'skipped', urls: urlList, words };
  const tasks = [];

  if (indexNowKey === EXPECTED_KEY) {
    tasks.push(
      fetch(INDEXNOW_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: HOST, key: indexNowKey, keyLocation: `https://${HOST}/${EXPECTED_KEY}.txt`, urlList })
      }).then(r => { results.indexNow = r.status; }).catch(() => { results.indexNow = 'error'; })
    );
  }

  tasks.push(
    fetch(WEBSUB_HUB, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `hub.mode=publish&hub.url=${encodeURIComponent(`https://${HOST}/rss.xml`)}`
    }).then(r => { results.webSub = r.status; }).catch(() => { results.webSub = 'error'; })
  );

  await Promise.all(tasks);

  // 4. Catat cooldown di DB jika baris sudah ada di blog_articles
  await fetch(`${supabaseUrl}/rest/v1/blog_articles?slug=eq.${encodeURIComponent(slug)}`, {
    method: 'PATCH',
    headers: { apikey: anonKey, Authorization: auth, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ last_indexed_at: new Date().toISOString() })
  }).catch(() => {});

  return json(200, { success: true, slug, ...results });
}
