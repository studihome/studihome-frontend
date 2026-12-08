import { onRequest as markdownOnRequest } from './api/markdown.js';

const STATIC_ASSET_ALIASES = new Map([
  ['/privasi', '/privacy'],
  ['/ketentuan', '/terms'],
  ['/dapur', '/dapur']
]);

function resolveStaticAssetTarget(pathname) {
  if (STATIC_ASSET_ALIASES.has(pathname)) {
    return STATIC_ASSET_ALIASES.get(pathname);
  }
  if (pathname.startsWith('/dapur/')) {
    return '/dapur';
  }
  return null;
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (!pathname.startsWith('/api/') && /\.md$/i.test(pathname)) {
    const rawPath = pathname.replace(/^\/+|\/+$/g, '').replace(/\.md$/i, '');
    const rewrittenUrl = new URL('/api/markdown', url.origin);
    rewrittenUrl.searchParams.set('path', rawPath);
    const rewrittenRequest = new Request(rewrittenUrl.toString(), {
      method: request.method,
      headers: request.headers
    });
    return markdownOnRequest({
      ...context,
      request: rewrittenRequest
    });
  }

  const assetTarget = resolveStaticAssetTarget(pathname);
  if (assetTarget && (request.method === 'GET' || request.method === 'HEAD')) {
    const targetUrl = new URL(assetTarget, url.origin);
    const assetRes = await env.ASSETS.fetch(
      new Request(targetUrl.toString(), { method: 'GET', redirect: 'follow' })
    );
    return new Response(request.method === 'HEAD' ? null : assetRes.body, {
      status: assetRes.ok ? 200 : assetRes.status,
      headers: new Headers(assetRes.headers)
    });
  }

  return context.next();
}
