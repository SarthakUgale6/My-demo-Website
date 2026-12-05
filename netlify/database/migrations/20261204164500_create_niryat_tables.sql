-- Niryat Kranti Foundation — Initial Database Schema
-- Auto-applied on Netlify deploy via @netlify/database

CREATE TABLE IF NOT EXISTS enquiries (
  id SERIAL PRIMARY KEY,
  ref_id TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  organization TEXT,
  category TEXT NOT NULL,
  subject TEXT,
  message TEXT,
  corridor_interest TEXT,
  status TEXT NOT NULL DEFAULT 'registered',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_ref_id ON enquiries (ref_id);
CREATE INDEX IF NOT EXISTS idx_enquiries_category ON enquiries (category);

CREATE TABLE IF NOT EXISTS corridor_interests (
  id SERIAL PRIMARY KEY,
  hub_id TEXT NOT NULL,
  hub_name TEXT NOT NULL,
  region TEXT NOT NULL,
  clicks_count INTEGER NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_corridor_hub UNIQUE (hub_id)
);
