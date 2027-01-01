import {llmsIndex} from '../../lib/llms';

export const dynamic = 'force-static';

/**
 * Curated llms.txt index for agents.
 * @return {Response}
 */
export function GET() {
  return new Response(llmsIndex(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
