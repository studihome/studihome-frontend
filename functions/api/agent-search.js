const BASE_URL = 'https://studihome.id';
const MAX_QUERY_LENGTH = 120;
const MAX_SOURCE_ROWS = 200;
const MAX_RESULTS = 5;
const SUPABASE_READ_TIMEOUT_MS = 3500;
const INTENT_LOG_TIMEOUT_MS = 1200;
const CACHE_CONTROL = 'public, s-maxage=300, stale-while-revalidate=600';

const normalizeText = value => String(value || '')
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9@._+\-\s]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const parseQuery = rawQuery => {
  const value = Array.isArray(rawQuery) ? rawQuery[0] : rawQuery;
  return String(value || '').trim().replace(/\s+/g, ' ');
};

const asNullableNumber = value => {
  if (value === null || value === undefined || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const formatRupiah = value => new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0
}).format(value);

const formatPrice = (minimum, maximum) => {
  if (minimum === null && maximum === null) return 'Hubungi Creator';
  if (minimum !== null && maximum !== null && maximum !== minimum) {
    return `${formatRupiah(minimum)} - ${formatRupiah(maximum)}`;
  }
  return `Mulai ${formatRupiah(minimum ?? maximum)}`;
};

const creatorFromRelation = relation => (
  Array.isArray(relation) ? relation[0] : relation
);

const withAbortTimeout = async (timeoutMs, task) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await task(controller.signal);
  } finally {
    clearTimeout(timeoutId);
  }
};

const scoreService = (service, creator, normalizedQuery, tokens) => {
  if (!normalizedQuery) return 1;

  const title = normalizeText(service.title);
  const description = normalizeText(service.description);
  const creatorName = normalizeText(creator?.display_name);
  const username = normalizeText(creator?.username);

  let score = 0;
  if (title === normalizedQuery) score += 100;
  if (title.includes(normalizedQuery)) score += 40;
  if (description.includes(normalizedQuery)) score += 18;
  if (creatorName.includes(normalizedQuery) || username.includes(normalizedQuery)) score += 30;

  tokens.forEach(token => {
    if (title.includes(token)) score += 12;
    if (description.includes(token)) score += 4;
    if (creatorName.includes(token) || username.includes(token)) score += 8;
  });

  return score;
};

const jsonResponse = (status, body, headOnly = false, extraHeaders = {}) => {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': CACHE_CONTROL,
    'Access-Control-Allow-Origin': '*',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders
  });
  return new Response(headOnly ? null : JSON.stringify(body), { status, headers });
};

export async function onRequest(context) {
  const { request, env } = context;
  const isHead = request.method === 'HEAD';
  if (request.method !== 'GET' && !isHead) {
    return jsonResponse(405, { error: 'Method Not Allowed' }, false, {
      Allow: 'GET, HEAD'
    });
  }

  const supabaseUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL;
  const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) {
    return jsonResponse(503, { error: 'Service temporarily unavailable' }, isHead);
  }

  const requestUrl = new URL(request.url);
  const query = parseQuery(requestUrl.searchParams.get('q'));
  if (query.length > MAX_QUERY_LENGTH) {
    return jsonResponse(400, {
      error: `Parameter q maksimal ${MAX_QUERY_LENGTH} karakter.`
    }, isHead);
  }

  let loggingTask = Promise.resolve();
  if (query.length > 2) {
    loggingTask = withAbortTimeout(
      INTENT_LOG_TIMEOUT_MS,
      signal => fetch(`${supabaseUrl}/rest/v1/rpc/record_ai_search`, {
        method: 'POST',
        headers: {
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({ p_query_text: query }),
        signal
      })
    )
      .then(response => {
        if (!response.ok) console.warn('[agent-search] Intent logging failed', response.status);
      })
      .catch(error => {
        const reason = error?.name === 'AbortError'
          ? 'timeout'
          : (error?.message || error);
        console.warn('[agent-search] Intent logging failed', reason);
      });
  }

  const normalizedQuery = normalizeText(query);
  const tokens = [...new Set(normalizedQuery.split(' ').filter(token => token.length >= 2))];
  const headers = {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${supabaseAnonKey}`,
    Accept: 'application/json'
  };

  try {
    const params = new URLSearchParams({
      is_active: 'eq.true',
      select: 'title,description,price_from,price_to,delivery_days,created_at,creator_profiles!inner(username,display_name,is_published)',
      'creator_profiles.is_published': 'eq.true',
      order: 'created_at.desc',
      limit: String(MAX_SOURCE_ROWS)
    });
    const [, upstream] = await Promise.all([
      loggingTask,
      withAbortTimeout(SUPABASE_READ_TIMEOUT_MS, async signal => {
        const response = await fetch(
          `${supabaseUrl}/rest/v1/creator_services?${params}`,
          { headers, signal }
        );
        const payload = response.ok ? await response.json() : null;
        return { response, payload };
      })
    ]);
    if (!upstream.response.ok) {
      console.error('[agent-search] Supabase read failed', upstream.response.status);
      return jsonResponse(502, { error: 'Upstream data source unavailable' }, isHead);
    }

    const payload = upstream.payload;
    const services = Array.isArray(payload) ? payload : [];
    const ranked = services
      .map((service, index) => {
        const creator = creatorFromRelation(service.creator_profiles);
        if (!creator?.username || creator.is_published === false) return null;
        const score = scoreService(service, creator, normalizedQuery, tokens);
        return { service, creator, score, index };
      })
      .filter(item => item && (!normalizedQuery || item.score > 0))
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, MAX_RESULTS);

    const results = ranked.map(({ service, creator }) => {
      const minimum = asNullableNumber(service.price_from);
      const maximum = asNullableNumber(service.price_to);
      return {
        layanan: String(service.title || 'Layanan AI'),
        deskripsi: String(service.description || ''),
        creator: String(creator.display_name || creator.username),
        username: String(creator.username),
        harga: formatPrice(minimum, maximum),
        harga_idr: { minimum, maximum },
        estimasi_hari: asNullableNumber(service.delivery_days),
        link_profil: `${BASE_URL}/${encodeURIComponent(creator.username)}`
      };
    });

    return jsonResponse(200, {
      status: 'success',
      source: 'Studihome AI Action',
      query,
      count: results.length,
      results,
      ...(results.length ? {} : { message: 'Tidak ditemukan layanan yang cocok.' })
    }, isHead);
  } catch (error) {
    if (error?.name === 'AbortError') {
      console.warn('[agent-search] Supabase read timed out');
      return jsonResponse(504, { error: 'Upstream data source timed out' }, isHead);
    }
    console.error('[agent-search] Unexpected error', error?.message || error);
    return jsonResponse(500, { error: 'Internal Server Error' }, isHead);
  }
}
