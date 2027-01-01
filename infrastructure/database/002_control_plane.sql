-- En Claro Agent Control Center: durable operational records.
CREATE TABLE IF NOT EXISTS agent_definitions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  specialty TEXT NOT NULL,
  description TEXT NOT NULL,
  autonomy TEXT NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 0 CHECK (enabled IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS agent_tasks (
  id TEXT PRIMARY KEY,
  case_id TEXT,
  agent_id TEXT NOT NULL REFERENCES agent_definitions(id),
  title TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('queued','running','waiting_approval','completed','failed','cancelled')),
  input_json TEXT,
  output_json TEXT,
  started_at TEXT,
  completed_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS approval_requests (
  id TEXT PRIMARY KEY,
  task_id TEXT NOT NULL REFERENCES agent_tasks(id),
  action_type TEXT NOT NULL,
  summary TEXT NOT NULL,
  details_json TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','cancelled')),
  reviewer_id TEXT,
  reviewer_notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  reviewed_at TEXT
);
CREATE TABLE IF NOT EXISTS audit_events (
  id TEXT PRIMARY KEY,
  actor_type TEXT NOT NULL CHECK (actor_type IN ('human','agent','system')),
  actor_id TEXT NOT NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  details_json TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_agent_tasks_status ON agent_tasks(status, created_at);
CREATE INDEX IF NOT EXISTS idx_agent_tasks_agent ON agent_tasks(agent_id, created_at);
CREATE INDEX IF NOT EXISTS idx_approval_requests_status ON approval_requests(status, created_at);
CREATE INDEX IF NOT EXISTS idx_audit_events_created ON audit_events(created_at);
INSERT OR IGNORE INTO agent_definitions (id,name,specialty,description,autonomy) VALUES
('document-intake','Document Analyst','Document intelligence','Extracts and structures information from financial documents. Secure document intake is not enabled yet.','Read / analyse'),
('mortgage-analyst','Mortgage Analyst','Mortgage analysis','Explains mortgage terms, repayment structures, fees and scenario calculations.','Read / calculate'),
('legal-researcher','Legal Researcher','Spanish financial regulation','Researches relevant Spanish legal and regulatory sources and prepares cited findings.','Research / draft'),
('financial-analyst','Financial Analyst','Financial modelling','Builds transparent calculations and compares financial alternatives using documented assumptions.','Calculate / draft'),
('quality-reviewer','Quality Reviewer','Evidence and consistency','Checks calculations, evidence, uncertainty and completeness before a report is submitted for review.','Review / flag'),
('case-coordinator','Case Coordinator','Workflow orchestration','Coordinates specialist hand-offs, tracks case state and requests human approval at defined gates.','Coordinate');
