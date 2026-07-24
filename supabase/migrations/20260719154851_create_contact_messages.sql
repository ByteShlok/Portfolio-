/*
# Create contact_messages table

## Purpose
Stores messages submitted through the portfolio contact form. This is a
single-tenant public portfolio with no sign-in screen, so anyone visiting
the site can submit a message using the anon key.

## New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name`  (text, not null) — sender's name
  - `email` (text, not null) — sender's email, used to reply
  - `subject` (text, not null) — message subject line
  - `message` (text, not null) — the message body
  - `read` (boolean, default false) — flag to mark message as read
  - `created_at` (timestamptz, default now()) — submission timestamp

## Security
- RLS enabled on `contact_messages`.
- INSERT allowed for anon + authenticated (public contact form).
- SELECT / UPDATE / DELETE restricted to authenticated users only
  (the portfolio owner reads/manages messages after signing in).
  The anon frontend only ever inserts; it never reads back.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Public insert: anyone can submit a contact message
DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated WITH CHECK (true);

-- Only authenticated owner can read messages
DROP POLICY IF EXISTS "auth_select_contact_messages" ON contact_messages;
CREATE POLICY "auth_select_contact_messages"
ON contact_messages FOR SELECT
TO authenticated USING (true);

-- Only authenticated owner can update (e.g. mark as read)
DROP POLICY IF EXISTS "auth_update_contact_messages" ON contact_messages;
CREATE POLICY "auth_update_contact_messages"
ON contact_messages FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

-- Only authenticated owner can delete
DROP POLICY IF EXISTS "auth_delete_contact_messages" ON contact_messages;
CREATE POLICY "auth_delete_contact_messages"
ON contact_messages FOR DELETE
TO authenticated USING (true);

-- Index for sorting by most recent
CREATE INDEX IF NOT EXISTS contact_messages_created_at_idx
ON contact_messages (created_at DESC);
