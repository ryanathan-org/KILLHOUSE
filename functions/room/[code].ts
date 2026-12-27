import { CODE_PATTERN } from '../../src/net/shared';

/** Pass a room connection from the site on to the Worker that holds the rooms. */
export const onRequestGet: PagesFunction<{ ROOMS: DurableObjectNamespace }> = ({ request, env, params }) => {
  const code = String(params.code);
  if (!CODE_PATTERN.test(code)) return new Response('Not found', { status: 404 });
  // Other websites may not open rooms from their visitors' browsers.
  if (request.headers.get('Origin') !== new URL(request.url).origin) return new Response('Forbidden', { status: 403 });
  return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(request);
};
