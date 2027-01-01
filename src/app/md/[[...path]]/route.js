import {markdownFor} from '../../../lib/llms';

/**
 * Markdown alternate for a public HTML page.
 * @param {Request} request
 * @param {{params: Promise<{path?: string[]}>}} context
 * @return {Promise<Response>}
 */
export async function GET(request, context) {
  const params = await context.params;
  const segments = params.path || [];
  const path = segments.length === 0 ? '/' : '/' + segments.join('/');
  const body = markdownFor(path);
  if (!body) {
    return new Response('Not found', {status: 404, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
  }
  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
