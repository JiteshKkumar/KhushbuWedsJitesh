/*
  # Create RSVPs Table for Wedding Invitation

  1. New Tables
    - `rsvps`
      - `id` (uuid, primary key) - Unique identifier for each RSVP
      - `guest_name` (text) - Name of the guest
      - `email` (text) - Email address of the guest
      - `phone` (text, optional) - Phone number
      - `attending` (boolean) - Whether they will attend
      - `guest_count` (integer) - Number of guests attending (including themselves)
      - `dietary_restrictions` (text, optional) - Any dietary restrictions or preferences
      - `message` (text, optional) - Special message for the couple
      - `created_at` (timestamptz) - When the RSVP was submitted

  2. Security
    - Enable RLS on `rsvps` table
    - Add policy for anyone to insert their RSVP (public access for guest submissions)
    - Only authenticated users (couple) can read all RSVPs
*/

CREATE TABLE IF NOT EXISTS rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  attending boolean NOT NULL DEFAULT true,
  guest_count integer NOT NULL DEFAULT 1,
  dietary_restrictions text DEFAULT '',
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit RSVP"
  ON rsvps
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all RSVPs"
  ON rsvps
  FOR SELECT
  TO authenticated
  USING (true);