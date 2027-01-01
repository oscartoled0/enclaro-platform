export interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const headers = {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin"
    };

    if (url.pathname === "/api/health" && request.method === "GET") {
      return Response.json(
        { ok: true, service: "enclaro-platform", stage: "mvp" },
        { headers }
      );
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { error: "Not found", message: "This API endpoint is not available in the MVP." },
        { status: 404, headers }
      );
    }

    return env.ASSETS.fetch(request);
  }
} satisfies ExportedHandler<Env>;
