import { CODE_PATTERN } from '../../src/net/shared';

/** The GitHub copy of the game has no server of its own and uses these rooms. */
const GUEST_SITE = 'https://ryanathan-org.github.io';

/** Pass a room connection from the site on to the Worker that holds the rooms. */
export const onRequestGet: PagesFunction<{ ROOMS: DurableObjectNamespace }> = ({ request, env, params }) => {
  const code = String(params.code);
  if (!CODE_PATTERN.test(code)) return new Response('Not found', { status: 404 });
  // Other websites may not open rooms from their visitors' browsers.
  const origin = request.headers.get('Origin');
  if (origin !== new URL(request.url).origin && origin !== GUEST_SITE) return new Response('Forbidden', { status: 403 });
  return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(request);
};
