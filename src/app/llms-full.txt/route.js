import {llmsFull} from '../../lib/llms';

export const dynamic = 'force-static';

/**
 * Longer factual notes for agents.
 * @return {Response}
 */
export function GET() {
  return new Response(llmsFull(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
