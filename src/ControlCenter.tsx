import { useEffect, useState } from 'react';
import { Activity, ArrowLeft, Bot, CheckCircle2, CircleAlert, ClipboardList, Clock3, FileSearch, GitBranch, Landmark, LockKeyhole, RefreshCw, Scale, ScrollText, ShieldCheck, Sparkles, Workflow } from 'lucide-react';

type Status = { ok: boolean; service: string; stage: string; runtime: { enabled: boolean; persistence: string; realtime: string }; agents: { id: string; name: string; specialty: string; description: string; autonomy: string; state: string }[]; approvals: { enabled: boolean; policy: string }; metrics: { activeExecutions: number; totalTasks: number; pendingApprovals: number }; updatedAt: string };
const iconMap = [FileSearch, Landmark, Scale, Activity, ClipboardList, ScrollText];

export default function ControlCenter() {
  const [data, setData] = useState<Status | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  async function refresh() {
    setLoading(true); setError('');
    try {
      const response = await fetch('/api/control/status', { headers: { accept: 'application/json' } });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      setData(await response.json() as Status);
    } catch (e) { setError(e instanceof Error ? e.message : 'Unable to load control status'); }
    finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, []);
  return <div className="control-shell">
    <aside className="control-sidebar">
      <a className="control-brand" href="/"><span className="control-brand-mark">e</span><span>en claro<small>AGENT PLATFORM</small></span></a>
      <div className="control-nav-label">WORKSPACE</div>
      <a className="control-nav active" href="/control"><Activity size={17}/> Overview</a>
      <a className="control-nav" href="#agents"><Bot size={17}/> Agents <span>06</span></a>
      <a className="control-nav" href="#workflows"><Workflow size={17}/> Workflows</a>
      <a className="control-nav" href="#approvals"><ShieldCheck size={17}/> Approvals</a>
      <a className="control-nav" href="#audit"><ScrollText size={17}/> Audit logs</a>
      <div className="control-sidebar-bottom"><LockKeyhole size={15}/><span>Supervised mode<small>Human approval required</small></span></div>
    </aside>
    <main className="control-main">
      <header className="control-topbar"><div><a href="/" className="control-back"><ArrowLeft size={15}/> Main website</a><span className="control-separator">/</span><span>Control Center</span></div><button className="control-refresh" onClick={() => void refresh()} disabled={loading}><RefreshCw size={15} className={loading ? 'spin' : ''}/> Refresh</button></header>
      <section className="control-content">
        <div className="control-heading"><div><div className="control-eyebrow">EN CLARO / OPERATIONS</div><h1>Agent Control Center</h1><p>Monitor specialist agents, workflows and human approvals.</p></div><span className="control-mode"><ShieldCheck size={15}/> SUPERVISED MODE</span></div>
        {error && <div className="control-error"><CircleAlert size={17}/> Could not load live status: {error}</div>}
        <div className="control-banner"><div className="control-banner-icon"><Sparkles size={20}/></div><div><strong>Control plane foundation</strong><p>The dashboard is connected to the En Claro Worker. Agent execution is not enabled yet, so no task activity is being fabricated.</p></div><span className="control-stage">FOUNDATION</span></div>
        <div className="control-metrics">
          <article><span>Specialist definitions</span><strong>{data?.agents.length ?? '—'}</strong><small>Registered in platform</small></article>
          <article><span>Active executions</span><strong>{data?.metrics.activeExecutions ?? 0}</strong><small>Runtime not provisioned</small></article>
          <article><span>Pending approvals</span><strong>{data?.metrics.pendingApprovals ?? 0}</strong><small>Stored in D1</small></article>
          <article><span>Runtime status</span><strong className="metric-text">{data?.runtime.enabled ? 'Online' : 'Not enabled'}</strong><small>{data?.runtime.persistence ?? 'Checking infrastructure'}</small></article>
        </div>
        <section className="control-section" id="agents"><div className="control-section-head"><div><div className="control-eyebrow">SPECIALIST LAYER</div><h2>Agent registry</h2><p>Initial agent responsibilities and operating boundaries.</p></div><span className="control-count">06 AGENTS</span></div>
          <div className="agent-grid">{(data?.agents ?? []).map((agent, index) => { const Icon = iconMap[index % iconMap.length]; return <article className="agent-card" key={agent.id}><div className="agent-card-top"><div className="agent-icon"><Icon size={19}/></div><span className="agent-state"><i/> {agent.state}</span></div><h3>{agent.name}</h3><div className="agent-specialty">{agent.specialty}</div><p>{agent.description}</p><div className="agent-card-foot"><span>Autonomy</span><strong>{agent.autonomy}</strong></div></article>; })}</div>
        </section>
        <div className="control-lower">
          <section className="control-panel" id="workflows"><div className="control-eyebrow">ORCHESTRATION</div><h2>Workflow engine</h2><div className="empty-state"><GitBranch size={21}/><strong>No workflows running</strong><p>Workflow execution will appear here once the orchestration runtime is connected.</p></div></section>
          <section className="control-panel" id="approvals"><div className="control-eyebrow">HUMAN IN THE LOOP</div><h2>Approval queue</h2><div className="empty-state"><ShieldCheck size={21}/><strong>Approval gate configured</strong><p>Important actions will require an explicit human decision before execution.</p></div></section>
        </div>
        <section className="control-panel audit-panel" id="audit"><div className="control-eyebrow">OBSERVABILITY</div><h2>System activity</h2><div className="audit-line"><CheckCircle2 size={17}/><div><strong>Control Center API reachable</strong><small>{data ? new Date(data.updatedAt).toLocaleString() : 'Checking connection'}</small></div><span>LIVE CHECK</span></div><div className="audit-line muted"><Clock3 size={17}/><div><strong>Execution event stream</strong><small>Not connected — no runtime events available.</small></div><span>PLANNED</span></div></section>
        <footer className="control-footer">EN CLARO · PRIVATE OPERATIONS CONSOLE <span>{loading ? 'SYNCING' : data?.ok ? 'API CONNECTED' : 'OFFLINE'}</span></footer>
      </section>
    </main>
  </div>;
}
