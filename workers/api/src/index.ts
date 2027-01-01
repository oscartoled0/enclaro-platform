export interface Env {
  ASSETS: Fetcher;
}

const agentRegistry = [
  { id: "document-intake", name: "Document Analyst", specialty: "Document intelligence", description: "Extracts and structures information from financial documents. Secure document intake is not enabled yet.", autonomy: "Read / analyse", state: "Defined" },
  { id: "mortgage-analyst", name: "Mortgage Analyst", specialty: "Mortgage analysis", description: "Explains mortgage terms, repayment structures, fees and scenario calculations.", autonomy: "Read / calculate", state: "Defined" },
  { id: "legal-researcher", name: "Legal Researcher", specialty: "Spanish financial regulation", description: "Researches relevant Spanish legal and regulatory sources and prepares cited findings.", autonomy: "Research / draft", state: "Defined" },
  { id: "financial-analyst", name: "Financial Analyst", specialty: "Financial modelling", description: "Builds transparent calculations and compares financial alternatives using documented assumptions.", autonomy: "Calculate / draft", state: "Defined" },
  { id: "quality-reviewer", name: "Quality Reviewer", specialty: "Evidence and consistency", description: "Checks calculations, evidence, uncertainty and completeness before a report is submitted for review.", autonomy: "Review / flag", state: "Defined" },
  { id: "case-coordinator", name: "Case Coordinator", specialty: "Workflow orchestration", description: "Coordinates specialist hand-offs, tracks case state and requests human approval at defined gates.", autonomy: "Coordinate", state: "Defined" }
] as const;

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
      return Response.json({
        ok: true,
        service: "enclaro-control-plane",
        stage: "foundation",
        runtime: { enabled: false, persistence: "D1 not provisioned", realtime: "Not connected" },
        agents: agentRegistry,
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
