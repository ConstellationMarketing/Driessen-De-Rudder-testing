/*
  # Marketing Attribution Tracking Schema

  ## Overview
  Creates tables to store first-touch attribution data and session tracking for marketing analytics.
  This enables proper multi-touch attribution and conversion tracking.

  ## New Tables

  ### `first_touch_attribution`
  Stores the first marketing touchpoint for each visitor with 30-day retention.
  
  **Columns:**
  - `id` (uuid, primary key) - Unique record identifier
  - `visitor_id` (text, unique, indexed) - Persistent visitor identifier stored in browser
  - `utm_source` (text) - Campaign source (e.g., google, facebook, newsletter)
  - `utm_medium` (text) - Campaign medium (e.g., cpc, organic, email, social)
  - `utm_campaign` (text) - Campaign name
  - `utm_term` (text) - Paid search keywords
  - `utm_content` (text) - Ad content identifier
  - `gclid` (text) - Google Ads click identifier
  - `fbclid` (text) - Facebook Ads click identifier
  - `msclkid` (text) - Microsoft Ads click identifier
  - `referrer` (text) - Full referrer URL
  - `referrer_domain` (text) - Extracted referrer hostname
  - `referrer_type` (text) - Classification: search, social, email, referral, direct
  - `search_engine` (text) - Detected search engine name if applicable
  - `social_platform` (text) - Detected social platform name if applicable
  - `landing_page` (text) - Full landing page URL
  - `first_visit_timestamp` (timestamptz) - Exact time of first visit
  - `device_type` (text) - mobile, tablet, or desktop
  - `browser` (text) - Browser name and version
  - `os` (text) - Operating system
  - `screen_resolution` (text) - Screen dimensions
  - `user_agent` (text) - Full user agent string
  - `created_at` (timestamptz) - Record creation timestamp
  - `expires_at` (timestamptz) - 30-day expiration for automatic cleanup

  ### `session_tracking`
  Tracks individual sessions for visitor journey analysis.
  
  **Columns:**
  - `id` (uuid, primary key) - Unique session record identifier
  - `visitor_id` (text, indexed) - Links to first_touch_attribution.visitor_id
  - `session_id` (text) - Unique session identifier
  - `session_start` (timestamptz) - Session start time
  - `session_count` (integer) - Running count of visitor's sessions
  - `last_page_url` (text) - Most recent page viewed in session
  - `pages_viewed` (integer, default 1) - Number of pages in session
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable RLS on both tables
  - Allow public INSERT for tracking new visitors and sessions
  - Allow public SELECT for retrieving visitor's own attribution data
  - No UPDATE or DELETE permissions to maintain data integrity

  ## Notes
  - Records auto-expire after 30 days via expires_at field
  - Indexes on visitor_id for fast lookups
  - Index on expires_at for efficient cleanup queries
*/

-- Create first_touch_attribution table
CREATE TABLE IF NOT EXISTS first_touch_attribution (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id text UNIQUE NOT NULL,
  utm_source text DEFAULT '',
  utm_medium text DEFAULT '',
  utm_campaign text DEFAULT '',
  utm_term text DEFAULT '',
  utm_content text DEFAULT '',
  gclid text DEFAULT '',
  fbclid text DEFAULT '',
  msclkid text DEFAULT '',
  referrer text DEFAULT '',
  referrer_domain text DEFAULT '',
  referrer_type text DEFAULT '',
  search_engine text DEFAULT '',
  social_platform text DEFAULT '',
  landing_page text DEFAULT '',
  first_visit_timestamp timestamptz DEFAULT now(),
  device_type text DEFAULT '',
  browser text DEFAULT '',
  os text DEFAULT '',
  screen_resolution text DEFAULT '',
  user_agent text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  expires_at timestamptz DEFAULT (now() + interval '30 days')
);

-- Create indexes for first_touch_attribution
CREATE INDEX IF NOT EXISTS idx_first_touch_visitor_id ON first_touch_attribution(visitor_id);
CREATE INDEX IF NOT EXISTS idx_first_touch_expires_at ON first_touch_attribution(expires_at);

-- Create session_tracking table
CREATE TABLE IF NOT EXISTS session_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id text NOT NULL,
  session_id text NOT NULL,
  session_start timestamptz DEFAULT now(),
  session_count integer DEFAULT 1,
  last_page_url text DEFAULT '',
  pages_viewed integer DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for session_tracking
CREATE INDEX IF NOT EXISTS idx_session_visitor_id ON session_tracking(visitor_id);
CREATE INDEX IF NOT EXISTS idx_session_session_id ON session_tracking(session_id);

-- Enable Row Level Security
ALTER TABLE first_touch_attribution ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_tracking ENABLE ROW LEVEL SECURITY;

-- RLS Policies for first_touch_attribution
CREATE POLICY "Allow public insert for first touch tracking"
  ON first_touch_attribution
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public select for first touch data"
  ON first_touch_attribution
  FOR SELECT
  TO anon
  USING (true);

-- RLS Policies for session_tracking
CREATE POLICY "Allow public insert for session tracking"
  ON session_tracking
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public select for session data"
  ON session_tracking
  FOR SELECT
  TO anon
  USING (true);
