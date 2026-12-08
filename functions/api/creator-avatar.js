const PROJECT_HOST = 'hbfmhwwxbgidsnljupca.supabase.co';
const PUBLIC_PREFIX = '/storage/v1/object/public/creator-media/';
const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}';
const AVATAR_PATH = new RegExp('^' + UUID + '(?:/' + UUID + ')?/avatar\\.webp$', 'i');
const MAX_BYTES = 1024 * 1024;
const TIMEOUT_MS = 5000;
const FALLBACK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><rect width="1" height="1" fill="transparent"/></svg>';

const BASE_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Cross-Origin-Resource-Policy': 'same-origin'
};

function sendJson(status, body, headOnly, extraHeaders = {}) {
  return new Response(headOnly ? null : JSON.stringify(body), {
    status,
    headers: {
      ...BASE_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      ...extraHeaders
    }
  });
}

function sendFallback(headOnly) {
  return new Response(headOnly ? null : FALLBACK, {
    status: 200,
    headers: {
      ...BASE_HEADERS,
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=60, s-maxage=60, stale-while-revalidate=300',
      'X-Studihome-Avatar-Fallback': '1'
    }
  });
}

export async function onRequest(context) {
  const { request } = context;
  const isHead = request.method === 'HEAD';
  if (request.method !== 'GET' && !isHead) {
    return sendJson(405, { status: 'error', error: 'Method Not Allowed' }, false, {
      Allow: 'GET, HEAD'
    });
  }

  const requestUrl = new URL(request.url);
  const objectPath = String(requestUrl.searchParams.get('path') || '').trim();

  if (!AVATAR_PATH.test(objectPath)) {
    return sendJson(400, { status: 'error', error: 'Invalid avatar path' }, isHead);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const upstream = 'https://' + PROJECT_HOST + PUBLIC_PREFIX + objectPath;
    const response = await fetch(upstream, {
      method: 'GET',
      redirect: 'error',
      signal: controller.signal,
      headers: { Accept: 'image/webp' }
    });

    if (!response.ok) return sendFallback(isHead);

    const contentType = String(response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (contentType !== 'image/webp') return sendFallback(isHead);

    const declaredLength = Number(response.headers.get('content-length') || 0);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BYTES) {
      return sendFallback(isHead);
    }

    const bytes = await response.arrayBuffer();
    if (!bytes.byteLength || bytes.byteLength > MAX_BYTES) return sendFallback(isHead);

    return new Response(isHead ? null : bytes, {
      status: 200,
      headers: {
        ...BASE_HEADERS,
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800'
      }
    });
  } catch (_) {
    return sendFallback(isHead);
  } finally {
    clearTimeout(timer);
  }
}
