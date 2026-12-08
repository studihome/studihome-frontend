import portfolioRoute from '../../portfolio-route.js';

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const HOST = 'studihome.id';
const KEY_FILE = 'a383b6cbcb704c04bf1dcb60f201d1af.txt';
const EXPECTED_KEY = 'a383b6cbcb704c04bf1dcb60f201d1af';
const MAX_BODY_BYTES = 4096;
const MAX_AUTHORIZATION_BYTES = 4096;
const REQUEST_TIMEOUT_MS = 10000;
const PORTFOLIO_PATH_PATTERN = /^\/([a-z0-9][a-z0-9-]{0,62})\/portfolio\/([a-z0-9][a-z0-9-]{0,119})$/;
const {
  routeSlug: portfolioRouteSlug,
  findByRouteSlug: findPortfolioByRouteSlug
} = portfolioRoute;

const textEncoder = new TextEncoder();
const utf8ByteLength = value => textEncoder.encode(String(value || '')).byteLength;

const jsonResponse = (status, body, extraHeaders = {}) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders
  }
});

const parseJsonResponse = async (response) => {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method !== 'POST') {
    return jsonResponse(405, { error: 'Method Not Allowed' }, { Allow: 'POST' });
  }

  const contentType = String(request.headers.get('content-type') || '').toLowerCase();
  if (!contentType.startsWith('application/json')) {
    return jsonResponse(415, { error: 'Content-Type must be application/json.' });
  }

  const declaredLength = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonResponse(413, { error: 'Request body is too large.' });
  }

  const authorization = String(request.headers.get('authorization') || '').trim();
  if (
    !authorization.startsWith('Bearer ') ||
    authorization.length <= 7 ||
    utf8ByteLength(authorization) > MAX_AUTHORIZATION_BYTES
  ) {
    return jsonResponse(401, { error: 'Authentication required.' });
  }

  const indexNowKey = String(env.INDEXNOW_KEY || '').trim();
  const supabaseUrl = String(env.VITE_SUPABASE_URL || env.SUPABASE_URL || '')
    .trim()
    .replace(/\/$/, '');
  const supabaseAnonKey = String(
    env.VITE_SUPABASE_ANON_KEY ||
    env.SUPABASE_ANON_KEY ||
    env.SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();

  if (!indexNowKey || !supabaseUrl || !supabaseAnonKey) {
    return jsonResponse(503, { error: 'IndexNow service is not configured.' });
  }
  if (indexNowKey !== EXPECTED_KEY) {
    console.error('[index-push] INDEXNOW_KEY does not match the deployed verification file.');
    return jsonResponse(500, { error: 'IndexNow key configuration mismatch.' });
  }

  let body;
  try {
    const rawText = await request.text();
    if (utf8ByteLength(rawText) > MAX_BODY_BYTES) {
      return jsonResponse(413, { error: 'Request body is too large.' });
    }
    body = JSON.parse(rawText);
  } catch {
    return jsonResponse(400, { error: 'Invalid JSON body.' });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return jsonResponse(400, { error: 'Invalid JSON body.' });
  }
  if (utf8ByteLength(JSON.stringify(body)) > MAX_BODY_BYTES) {
    return jsonResponse(413, { error: 'Request body is too large.' });
  }

  let targetUrl;
  try {
    targetUrl = new URL(String(body.url || '').trim());
  } catch {
    return jsonResponse(400, { error: 'A valid URL is required.' });
  }

  if (
    targetUrl.protocol !== 'https:' ||
    targetUrl.hostname.toLowerCase() !== HOST ||
    targetUrl.port ||
    targetUrl.username ||
    targetUrl.password ||
    targetUrl.search ||
    targetUrl.hash
  ) {
    return jsonResponse(400, { error: 'URL must be a canonical HTTPS portfolio URL on studihome.id.' });
  }

  const pathMatch = targetUrl.pathname.match(PORTFOLIO_PATH_PATTERN);
  if (!pathMatch) {
    return jsonResponse(400, { error: 'Only canonical creator portfolio URLs can be submitted.' });
  }
  const [, username, portfolioSlug] = pathMatch;
  if (utf8ByteLength(`https://${HOST}${targetUrl.pathname}`) > 2048) {
    return jsonResponse(400, { error: 'URL is too long.' });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const supabaseHeaders = {
    apikey: supabaseAnonKey,
    Authorization: authorization,
    Accept: 'application/json'
  };

  try {
    const authResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: supabaseHeaders,
      signal: controller.signal
    });
    const authUser = await parseJsonResponse(authResponse);
    if (!authResponse.ok || !authUser?.id || authUser.is_anonymous === true) {
      return jsonResponse(401, { error: 'Authentication required.' });
    }

    const profileQuery = new URLSearchParams({
      select: 'id',
      user_id: `eq.${authUser.id}`,
      username: `eq.${username}`,
      is_published: 'eq.true',
      limit: '1'
    });
    const profileResponse = await fetch(
      `${supabaseUrl}/rest/v1/creator_profiles?${profileQuery.toString()}`,
      { headers: supabaseHeaders, signal: controller.signal }
    );
    const profiles = await parseJsonResponse(profileResponse);
    if (!profileResponse.ok) {
      console.warn('[index-push] Creator ownership lookup failed', profileResponse.status);
      return jsonResponse(502, { error: 'Unable to verify portfolio ownership.' });
    }
    const creator = Array.isArray(profiles) ? profiles[0] : null;
    if (!creator?.id) {
      return jsonResponse(403, { error: 'Published portfolio ownership could not be verified.' });
    }

    const portfolioQuery = new URLSearchParams({
      select: 'id,title',
      creator_id: `eq.${creator.id}`,
      is_active: 'eq.true',
      limit: '1000'
    });
    const portfolioResponse = await fetch(
      `${supabaseUrl}/rest/v1/creator_portfolios?${portfolioQuery.toString()}`,
      { headers: supabaseHeaders, signal: controller.signal }
    );
    const portfolios = await parseJsonResponse(portfolioResponse);
    if (!portfolioResponse.ok) {
      console.warn('[index-push] Portfolio lookup failed', portfolioResponse.status);
      return jsonResponse(502, { error: 'Unable to verify portfolio ownership.' });
    }
    const portfolio = Array.isArray(portfolios)
      ? findPortfolioByRouteSlug(portfolios, portfolioSlug)
      : null;
    if (!portfolio) {
      return jsonResponse(403, { error: 'Published portfolio ownership could not be verified.' });
    }

    const canonicalPortfolioSlug = portfolioRouteSlug(portfolio, portfolios);
    const normalizedUrl = `https://${HOST}/${username}/portfolio/${canonicalPortfolioSlug}`;
    if (portfolioSlug !== canonicalPortfolioSlug) {
      return jsonResponse(409, {
        error: 'Use the canonical portfolio URL.',
        canonicalUrl: normalizedUrl
      });
    }

    const reservationResponse = await fetch(
      `${supabaseUrl}/rest/v1/rpc/reserve_indexnow_submission`,
      {
        method: 'POST',
        headers: {
          ...supabaseHeaders,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ p_target_url: normalizedUrl }),
        signal: controller.signal
      }
    );
    const reservation = await parseJsonResponse(reservationResponse);
    if (!reservationResponse.ok) {
      console.warn('[index-push] Submission reservation failed', reservationResponse.status);
      return jsonResponse(502, { error: 'Unable to reserve IndexNow submission.' });
    }
    if (reservation?.reason === 'duplicate') {
      return jsonResponse(200, { success: true, duplicate: true, url: normalizedUrl });
    }
    if (reservation?.reason === 'rate_limited') {
      return jsonResponse(429, { error: 'IndexNow submission limit reached.' });
    }
    if (reservation?.allowed !== true) {
      return jsonResponse(403, { error: 'IndexNow submission was not authorized.' });
    }

    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: HOST,
        key: indexNowKey,
        keyLocation: `https://${HOST}/${KEY_FILE}`,
        urlList: [normalizedUrl]
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      console.warn('[index-push] IndexNow rejected submission', response.status);
      return jsonResponse(response.status, {
        error: 'IndexNow rejected the submission.',
        indexNowStatus: response.status
      });
    }

    return jsonResponse(200, {
      success: true,
      message: 'URL submitted to IndexNow.',
      indexNowStatus: response.status,
      url: normalizedUrl
    });
  } catch (error) {
    if (error?.name === 'AbortError') {
      return jsonResponse(504, { error: 'IndexNow request timed out.' });
    }
    console.error('[index-push] Request failed', error?.message || error);
    return jsonResponse(502, { error: 'Unable to process IndexNow submission.' });
  } finally {
    clearTimeout(timeoutId);
  }
}
