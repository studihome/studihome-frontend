import { onRequest as markdownOnRequest } from './api/markdown.js';

export async function onRequest(context) {
  const { request } = context;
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

  return context.next();
}
