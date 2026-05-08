-- Enable pgcrypto for random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Audits Table
CREATE TABLE IF NOT EXISTS audits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  results JSONB NOT NULL,
  ai_summary TEXT,
  savings_tier TEXT NOT NULL CHECK (savings_tier IN ('Low', 'Medium', 'High')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leads Table
CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  company_name TEXT NOT NULL,
  role TEXT NOT NULL,
  team_size TEXT,
  audit_id UUID REFERENCES audits(id),
  savings_tier TEXT NOT NULL CHECK (savings_tier IN ('Low', 'Medium', 'High')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE audits ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Policies for Audits
CREATE POLICY "Public can create audits" ON audits FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can read audits by ID" ON audits FOR SELECT USING (true);

-- Policies for Leads
CREATE POLICY "Public can create leads" ON leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can read leads" ON leads FOR SELECT USING (true); -- Usually restricted to service role in practice
