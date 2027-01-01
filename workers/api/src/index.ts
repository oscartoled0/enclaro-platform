export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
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

    if (url.pathname === "/api/control/status" && request.method === "GET") {
      const [agents, tasks, approvals] = await Promise.all([
        env.DB.prepare("SELECT id, name, specialty, description, autonomy, enabled FROM agent_definitions ORDER BY name").all(),
        env.DB.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN status IN ('queued','running') THEN 1 ELSE 0 END) AS active FROM agent_tasks").first<{ total: number; active: number }>(),
        env.DB.prepare("SELECT COUNT(*) AS pending FROM approval_requests WHERE status = 'pending'").first<{ pending: number }>()
      ]);
      return Response.json({
        ok: true,
        service: "enclaro-control-plane",
        stage: "foundation",
        runtime: { enabled: false, persistence: "D1 connected", realtime: "Not connected" },
        agents: agents.results.map((agent) => ({
          ...agent,
          state: agent.enabled ? "Enabled · runtime pending" : "Configured · inactive"
        })),
        metrics: {
          activeExecutions: tasks?.active ?? 0,
          totalTasks: tasks?.total ?? 0,
          pendingApprovals: approvals?.pending ?? 0
        },
        approvals: { enabled: true, policy: "Human approval required for consequential actions; execution gate pending runtime implementation." },
        updatedAt: new Date().toISOString()
      }, { headers });
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { error: "Not found", message: "This API endpoint is not available." },
        { status: 404, headers }
      );
    }

    return env.ASSETS.fetch(request);
  }
} satisfies ExportedHandler<Env>;
