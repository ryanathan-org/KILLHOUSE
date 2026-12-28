import { CODE_PATTERN, TICK_RATE } from '../src/net/shared';
import { Room } from './room';

// The Worker that holds the rooms. It has no public address of its own: the
// Pages site passes /room/CODE on to it (functions/room/[code].ts).

interface Env {
  ROOMS: DurableObjectNamespace;
}

export class KillhouseRoom implements DurableObject {
  private readonly room = new Room();
  private timer: ReturnType<typeof setInterval> | undefined;

  fetch(request: Request): Response {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('Expected a WebSocket', { status: 426 });
    const { 0: client, 1: socket } = new WebSocketPair();
    socket.accept();
    const id = this.room.join((text) => {
      try {
        socket.send(text);
      } catch {
        // Closing already; the close event removes the player.
      }
    }, Date.now());
    if (id === null) {
      socket.send(JSON.stringify({ t: 'full' }));
      socket.close(1000, 'full');
      return new Response(null, { status: 101, webSocket: client });
    }
    const gone = (): void => this.room.drop(id, Date.now());
    socket.addEventListener('message', (e) => {
      if (typeof e.data === 'string' && this.room.message(id, e.data, Date.now())) return;
      this.room.bye(id);
      socket.close(1000, 'bye');
    });
    socket.addEventListener('close', gone);
    socket.addEventListener('error', gone);
    this.timer ??= setInterval(() => {
      this.room.tick(Date.now());
      // Also runs while the last player's place is being kept.
      if (this.room.size) return;
      clearInterval(this.timer);
      this.timer = undefined;
    }, 1000 / TICK_RATE);
    return new Response(null, { status: 101, webSocket: client });
  }
}

export default {
  fetch(request: Request, env: Env): Response | Promise<Response> {
    const code = new URL(request.url).pathname.match(/^\/room\/([^/]+)$/)?.[1] ?? '';
    if (!CODE_PATTERN.test(code)) return new Response('Not found', { status: 404 });
    return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(request);
  },
};
