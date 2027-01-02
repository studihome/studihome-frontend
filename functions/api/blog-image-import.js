const MAX_BYTES = 5 * 1024 * 1024;
const MAX_REDIRECTS = 5;
const FETCH_TIMEOUT_MS = 10000;

const ALLOWED_INPUT_HOSTS = new Set([
  'drive.google.com',
  'docs.google.com',
  'drive.usercontent.google.com',
  'photos.app.goo.gl',
  'photos.google.com',
  'lh3.googleusercontent.com',
  'lh4.googleusercontent.com',
  'lh5.googleusercontent.com',
  'lh6.googleusercontent.com'
]);

const json = (status, body, extra = {}) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extra
  }
});

function isSafeRedirectHost(hostname) {
  const h = String(hostname || '').toLowerCase();
  return ALLOWED_INPUT_HOSTS.has(h) ||
    h === 'goo.gl' ||
    h.endsWith('.googleusercontent.com') ||
    h.endsWith('.google.com');
}

function parseSafeUrl(raw, allowRedirectHosts = false) {
  try {
    const u = new URL(String(raw || '').trim());
    if (u.protocol !== 'https:') return null;
    if (u.username || u.password || u.port) return null;
    const h = u.hostname.toLowerCase();
    if (/^\d+\.\d+\.\d+\.\d+$/.test(h) || h.includes(':')) return null;
    if (allowRedirectHosts ? !isSafeRedirectHost(h) : !ALLOWED_INPUT_HOSTS.has(h)) return null;
    return u;
  } catch {
    return null;
  }
}

function extractDriveFileId(u) {
  const h = u.hostname.toLowerCase();
  if (h !== 'drive.google.com' && h !== 'docs.google.com' && h !== 'drive.usercontent.google.com') return null;
  const mPath = u.pathname.match(/\/(?:file\/)?d\/([a-zA-Z0-9_-]{15,80})/);
  const id = mPath?.[1] || u.searchParams.get('id') || '';
  return /^[a-zA-Z0-9_-]{15,80}$/.test(id) ? id : null;
}

function detectImageMagic(bytes) {
  if (!bytes || bytes.length < 12) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { mime: 'image/jpeg', ext: 'jpg' };
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
      bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a) return { mime: 'image/png', ext: 'png' };
  if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return { mime: 'image/webp', ext: 'webp' };
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38 &&
      (bytes[4] === 0x37 || bytes[4] === 0x39) && bytes[5] === 0x61) return { mime: 'image/gif', ext: 'gif' };
  return null;
}

async function safeFetchGoogle(startUrl, accept) {
  let current = parseSafeUrl(startUrl, true);
  if (!current) return null;
  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const res = await fetch(current.toString(), {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; StudihomeMediaImporter/1.0)',
          'Accept': accept
        },
        signal: controller.signal
      });
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get('location');
        if (!loc) return null;
        const nextUrl = new URL(loc, current).toString();
        if (nextUrl.includes('accounts.google.com')) return { blockedPrivate: true };
        current = parseSafeUrl(nextUrl, true);
        if (!current) return null;
        continue;
      }
      return res;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

async function fetchImageBinary(url) {
  const res = await safeFetchGoogle(url, 'image/webp,image/png,image/jpeg,image/gif,*/*;q=0.8');
  if (!res || res.blockedPrivate || !res.ok) return { error: res?.blockedPrivate ? 'private' : 'fetch' };
  const len = Number(res.headers.get('content-length') || 0);
  if (len > MAX_BYTES) return { error: 'too_large' };
  const buf = new Uint8Array(await res.arrayBuffer());
  if (buf.byteLength > MAX_BYTES) return { error: 'too_large' };
  const sig = detectImageMagic(buf);
  if (!sig) return { error: 'not_image' };
  return { bytes: buf, ...sig };
}

function upgradeGoogleUserContentSize(rawUrl) {
  const decoded = String(rawUrl || '').replace(/&amp;/g, '&').trim();
  const u = parseSafeUrl(decoded, true);
  if (!u || !u.hostname.endsWith('.googleusercontent.com')) return null;
  if (/=[a-zA-Z0-9_-]+$/.test(u.pathname)) {
    u.pathname = u.pathname.replace(/=[a-zA-Z0-9_-]+$/, '=w1600-no');
  } else {
    u.pathname = u.pathname + '=w1600-no';
  }
  return u.toString();
}

async function resolveGooglePhotosImage(shareUrl) {
  const res = await safeFetchGoogle(shareUrl, 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8');
  if (!res || res.blockedPrivate || !res.ok) return null;
  const html = (await res.text()).slice(0, 350000);
  const ogMatch =
    html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
    html.match(/(https:\/\/lh[3-6]\.googleusercontent\.com\/pw\/[A-Za-z0-9_-]+)/i);
  if (!ogMatch?.[1]) return null;
  return upgradeGoogleUserContentSize(ogMatch[1]) || ogMatch[1].replace(/&amp;/g, '&');
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json(405, { error: 'Method Not Allowed' }, { Allow: 'POST' });

  const auth = String(request.headers.get('authorization') || '').trim();
  if (!auth.startsWith('Bearer ') || auth.length < 20 || auth.length > 4096) {
    return json(401, { error: 'Admin authentication required.' });
  }

  const supabaseUrl = String(env.SUPABASE_URL || env.VITE_SUPABASE_URL || '').trim().replace(/\/$/, '');
  const anonKey = String(env.SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY || '').trim();
  if (!supabaseUrl || !anonKey) return json(503, { error: 'Supabase not configured.' });

  const adminCheck = await fetch(`${supabaseUrl}/rest/v1/rpc/is_admin`, {
    method: 'POST',
    headers: { apikey: anonKey, Authorization: auth, 'Content-Type': 'application/json' },
    body: '{}'
  });
  const isAdmin = adminCheck.ok ? await adminCheck.json().catch(() => false) : false;
  if (isAdmin !== true) return json(403, { error: 'Admin privilege required.' });

  let payload;
  try { payload = await request.json(); } catch { return json(400, { error: 'Invalid JSON.' }); }

  const inputUrl = parseSafeUrl(payload?.url, false);
  if (!inputUrl) {
    return json(400, { error: 'Hanya mendukung link HTTPS resmi dari Google Drive atau Google Photos.' });
  }

  let fetched = null;
  const driveId = extractDriveFileId(inputUrl);
  const host = inputUrl.hostname.toLowerCase();

  if (driveId) {
    const candidates = [
      `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600`,
      `https://lh3.googleusercontent.com/d/${driveId}=w1600`,
      `https://drive.usercontent.google.com/download?id=${driveId}&export=download`,
      `https://drive.google.com/uc?export=download&id=${driveId}`
    ];
    for (const c of candidates) {
      const attempt = await fetchImageBinary(c);
      if (attempt.bytes) { fetched = attempt; break; }
      if (attempt.error === 'too_large') return json(413, { error: 'Ukuran gambar melebihi batas 5 MB.' });
    }
    if (!fetched) {
      return json(422, { error: 'Link Google Drive tidak terbaca sebagai gambar publik. Ubah akses file menjadi "Siapa saja yang memiliki link" (Pelihat), atau gunakan tombol Upload Gambar langsung.' });
    }
  } else if (host === 'photos.app.goo.gl' || host === 'photos.google.com') {
    const resolved = await resolveGooglePhotosImage(inputUrl.toString());
    if (!resolved) {
      return json(422, { error: 'Link Google Foto terkunci atau tidak memuat pratinjau gambar. Di Google Foto pilih Bagikan → Buat link, lalu tempel link photos.app.goo.gl di sini, atau pakai tombol Upload Gambar.' });
    }
    const attempt = await fetchImageBinary(resolved);
    if (attempt.error === 'too_large') return json(413, { error: 'Ukuran gambar melebihi batas 5 MB.' });
    if (!attempt.bytes) {
      return json(422, { error: 'Gagal mengunduh gambar dari Google Foto. Gunakan tombol Upload Gambar langsung dari galeri.' });
    }
    fetched = attempt;
  } else if (host.endsWith('.googleusercontent.com')) {
    const upgraded = upgradeGoogleUserContentSize(inputUrl.toString()) || inputUrl.toString();
    const attempt = await fetchImageBinary(upgraded);
    if (attempt.error === 'too_large') return json(413, { error: 'Ukuran gambar melebihi batas 5 MB.' });
    if (!attempt.bytes) return json(422, { error: 'URL gambar Google tidak dapat diunduh sebagai file gambar valid.' });
    fetched = attempt;
  }

  const rand = crypto.randomUUID().replace(/-/g, '').slice(0, 10);
  const objectPath = `balkon/${Date.now()}-${rand}.${fetched.ext}`;
  const uploadRes = await fetch(`${supabaseUrl}/storage/v1/object/site-media/${objectPath}`, {
    method: 'POST',
    headers: {
      apikey: anonKey,
      Authorization: auth,
      'Content-Type': fetched.mime,
      'cache-control': '31536000',
      'x-upsert': 'true'
    },
    body: fetched.bytes
  });

  if (!uploadRes.ok) {
    const errText = await uploadRes.text().catch(() => '');
    return json(502, { error: 'Gagal menyimpan gambar ke Supabase Storage (site-media/balkon).', detail: errText.slice(0, 160) });
  }

  return json(200, {
    success: true,
    url: `${supabaseUrl}/storage/v1/object/public/site-media/${objectPath}`,
    mime: fetched.mime,
    size: fetched.bytes.byteLength
  });
}
