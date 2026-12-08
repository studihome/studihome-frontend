const SHA_PATTERN = /^[0-9a-f]{40}$/i;
const ALLOWED_ENVIRONMENTS = new Set([
  'production',
  'preview',
  'development'
]);

const jsonResponse = (status, body, headOnly = false, extraHeaders = {}) => new Response(
  headOnly ? null : JSON.stringify(body),
  {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders
    }
  }
);

export function onRequest(context) {
  const { request, env } = context;
  const isHead = request.method === 'HEAD';
  if (request.method !== 'GET' && !isHead) {
    return jsonResponse(
      405,
      { status: 'error', error: 'Method Not Allowed' },
      false,
      { Allow: 'GET, HEAD' }
    );
  }

  const commit = String(
    env.CF_PAGES_COMMIT_SHA || env.VERCEL_GIT_COMMIT_SHA || ''
  ).trim().toLowerCase();

  const branch = String(env.CF_PAGES_BRANCH || '').trim();
  const rawEnvironment = String(
    env.VERCEL_ENV || (branch ? (branch === 'main' ? 'production' : 'preview') : '')
  ).trim().toLowerCase();

  const environment = ALLOWED_ENVIRONMENTS.has(rawEnvironment)
    ? rawEnvironment
    : 'unknown';

  if (!SHA_PATTERN.test(commit)) {
    return jsonResponse(
      503,
      {
        status: 'unavailable',
        commit: null,
        environment
      },
      isHead
    );
  }

  return jsonResponse(
    200,
    {
      status: 'ok',
      commit,
      environment
    },
    isHead
  );
}
