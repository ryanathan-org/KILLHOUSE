// The few Cloudflare types used here, so the project needs no extra package.
interface DurableObjectNamespace {
  idFromName(name: string): unknown;
  get(id: unknown): { fetch(request: Request): Promise<Response> };
}
interface DurableObject {
  fetch(request: Request): Response | Promise<Response>;
}
interface WebSocket {
  accept(): void;
}
interface ResponseInit {
  webSocket?: WebSocket;
}
declare const WebSocketPair: new () => { 0: WebSocket; 1: WebSocket };
type PagesFunction<Env> = (context: { request: Request; env: Env; params: Record<string, string | string[]> }) => Response | Promise<Response>;
