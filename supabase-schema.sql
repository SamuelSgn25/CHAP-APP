-- Supabase Schema for CHAP-APP
-- Run this in your Supabase SQL Editor

-- Rooms table (public, anyone can read)
CREATE TABLE IF NOT EXISTS rooms (
	id SERIAL PRIMARY KEY,
	name TEXT NOT NULL UNIQUE,
	created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Messages table (references auth.users via user_id UUID)
CREATE TABLE IF NOT EXISTS messages (
	id BIGSERIAL PRIMARY KEY,
	room_id INT NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
	user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
	username TEXT NOT NULL,
	content TEXT NOT NULL,
	created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Realtime for messages table (run after table creation)
ALTER PUBLICATION supabase_realtime ADD TABLE messages;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_messages_room_created_at ON messages(room_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_room_id_id ON messages(room_id, id DESC);
CREATE INDEX IF NOT EXISTS idx_messages_user_id ON messages(user_id);

-- Enable Row Level Security
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies for rooms (everyone can read)
CREATE POLICY "Anyone can read rooms" ON rooms
	FOR SELECT
	USING (true);

-- RLS Policies for messages (everyone can read and insert their own)
CREATE POLICY "Anyone can read messages" ON messages
	FOR SELECT
	USING (true);

CREATE POLICY "Authenticated users can insert messages" ON messages
	FOR INSERT
	WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update their own messages" ON messages
	FOR UPDATE
	USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own messages" ON messages
	FOR DELETE
	USING (auth.uid() = user_id);

-- Seed default rooms if none exist
INSERT INTO rooms (name) 
SELECT 'Général' WHERE NOT EXISTS (SELECT 1 FROM rooms WHERE name = 'Général')
UNION ALL
SELECT 'Tech' WHERE NOT EXISTS (SELECT 1 FROM rooms WHERE name = 'Tech')
UNION ALL
SELECT 'Détente' WHERE NOT EXISTS (SELECT 1 FROM rooms WHERE name = 'Détente');

