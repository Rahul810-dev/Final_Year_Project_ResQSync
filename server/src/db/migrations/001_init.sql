CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TYPE user_role AS ENUM ('citizen', 'rescue_team', 'admin');
CREATE TYPE incident_type AS ENUM ('flood', 'earthquake', 'fire', 'landslide', 'medical', 'other');
CREATE TYPE incident_status AS ENUM ('reported', 'assigned', 'en_route', 'resolved', 'duplicate', 'rejected');
CREATE TYPE severity_level AS ENUM ('life_threatening', 'injured_or_trapped', 'needs_supplies', 'info');

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT UNIQUE,
  password_hash TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'citizen',
  phone_verified BOOLEAN NOT NULL DEFAULT false,
  identity_level SMALLINT NOT NULL DEFAULT 0,      -- 0 none, 1 phone OTP, 2 govt ID (future)
  trust_score REAL NOT NULL DEFAULT 0.5,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  region TEXT NOT NULL DEFAULT 'chennai',
  last_location GEOGRAPHY(Point, 4326),
  is_available BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE team_members (
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (team_id, user_id)
);

-- id is generated ON THE CLIENT so offline retries are idempotent
CREATE TABLE incidents (
  id UUID PRIMARY KEY,
  reporter_id UUID REFERENCES users(id),
  type incident_type NOT NULL,
  severity severity_level NOT NULL DEFAULT 'info',
  people_count INT NOT NULL DEFAULT 1,
  description TEXT,
  location GEOGRAPHY(Point, 4326) NOT NULL,
  region TEXT NOT NULL DEFAULT 'chennai',
  status incident_status NOT NULL DEFAULT 'reported',
  channel TEXT NOT NULL DEFAULT 'web',             -- web | outbox_sync | sms
  has_proof BOOLEAN NOT NULL DEFAULT false,
  priority_score REAL NOT NULL DEFAULT 0,
  verification_score REAL NOT NULL DEFAULT 0.5,
  parent_incident_id UUID REFERENCES incidents(id), -- set when merged as duplicate
  reported_at TIMESTAMPTZ NOT NULL,                 -- client time
  received_at TIMESTAMPTZ NOT NULL DEFAULT now()    -- server time
);
CREATE INDEX incidents_location_idx ON incidents USING GIST (location);
CREATE INDEX incidents_priority_idx ON incidents (status, priority_score DESC);

CREATE TABLE assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  incident_id UUID NOT NULL REFERENCES incidents(id),
  team_id UUID NOT NULL REFERENCES teams(id),
  status TEXT NOT NULL DEFAULT 'assigned',
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE shelters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'shelter',            -- shelter | medical | food | supplies
  capacity INT NOT NULL DEFAULT 0,
  occupancy INT NOT NULL DEFAULT 0,
  location GEOGRAPHY(Point, 4326) NOT NULL,
  region TEXT NOT NULL DEFAULT 'chennai'
);

CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  body TEXT,
  region TEXT NOT NULL DEFAULT 'chennai',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);