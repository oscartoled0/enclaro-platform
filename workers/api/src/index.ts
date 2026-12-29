export interface Env {
  DOCUMENTS: R2Bucket;
  DB: D1Database;
  OPENAI_API_KEY: string;
}
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const headers = { 'content-type': 'application/json; charset=utf-8', 'x-content-type-options': 'nosniff' };
    if (request.method === 'GET' && url.pathname === '/api/health') {
      return new Response(JSON.stringify({ ok: true, service: 'enclaro-api', stage: 'scaffold' }), { headers });
    }
    // Upload and analysis endpoints are deliberately not enabled until authentication,
    // consent, file validation, malware scanning and retention controls are implemented.
    return new Response(JSON.stringify({ error: 'Endpoint not implemented', path: url.pathname }), { status: 501, headers });
  }
};
