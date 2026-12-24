/*
  # Early Access Submissions Table

  1. New Tables
    - `early_access_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `name` (text) - Full name of the applicant
      - `email` (text, unique) - Email address for contact
      - `age_bracket` (text, nullable) - Optional age bracket selection
      - `consent_given` (boolean) - Whether user consented to data storage
      - `created_at` (timestamptz) - Timestamp of submission
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `early_access_submissions` table
    - Add policy for authenticated admin users to read all submissions
    - Add policy for anyone to insert their own submission (public form)

  3. Indexes
    - Add index on email for faster lookups
    - Add index on created_at for sorting

  4. Notes
    - Email must be unique to prevent duplicate submissions
    - Consent must be true to comply with DPDP requirements
    - Age bracket is optional for better data collection flexibility
*/

-- Create early_access_submissions table
CREATE TABLE IF NOT EXISTS early_access_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  age_bracket text,
  consent_given boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE early_access_submissions ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert their submission (public form)
CREATE POLICY "Anyone can submit early access request"
  ON early_access_submissions
  FOR INSERT
  TO anon
  WITH CHECK (consent_given = true);

-- Policy: Authenticated users can view all submissions (for admin dashboard)
CREATE POLICY "Authenticated users can view all submissions"
  ON early_access_submissions
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Authenticated users can update submissions
CREATE POLICY "Authenticated users can update submissions"
  ON early_access_submissions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_early_access_email ON early_access_submissions(email);
CREATE INDEX IF NOT EXISTS idx_early_access_created_at ON early_access_submissions(created_at DESC);

-- Add trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_early_access_updated_at'
  ) THEN
    CREATE TRIGGER update_early_access_updated_at
      BEFORE UPDATE ON early_access_submissions
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;
