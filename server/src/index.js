import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server as SocketIOServer } from 'socket.io';
import { createClient } from '@supabase/supabase-js';

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://kkfnqujjdtaseerrkktr.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtrZm5xdWpqZHRhc2VlcnJra3RyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NjQwMDAsImV4cCI6MjA3ODQ0MDAwMH0.F8X_nJlQrTwlRe4b_BDOlxjajPvjZKaUDHkiZcadXhs';

// Create Supabase client with service role key for server-side operations
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

async function main() {
	const app = express();
	const server = http.createServer(app);
	const io = new SocketIOServer(server, {
		cors: {
			origin: CLIENT_ORIGIN,
			methods: ['GET', 'POST'],
			credentials: true
		}
	});

	app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
	app.use(express.json());

	// Health check
	app.get('/api/health', (_req, res) => {
		res.json({ ok: true });
	});

	// Get rooms
	app.get('/api/rooms', async (_req, res) => {
		try {
			const { data, error } = await supabase
				.from('rooms')
				.select('id, name')
				.order('id', { ascending: true });

			if (error) throw error;
			res.json(data || []);
		} catch (err) {
			console.error('Error fetching rooms:', err);
			res.status(500).json({ error: 'Erreur serveur' });
		}
	});

	// Get messages for a room
	app.get('/api/rooms/:roomId/messages', async (req, res) => {
		try {
			const roomId = Number(req.params.roomId);
			if (!Number.isFinite(roomId)) {
				return res.status(400).json({ error: 'roomId invalide' });
			}

			const limit = Math.min(Number(req.query.limit) || 30, 100);
			const beforeId = req.query.beforeId ? Number(req.query.beforeId) : null;

			let query = supabase
				.from('messages')
				.select('id, room_id, user_id, username, content, created_at')
				.eq('room_id', roomId)
				.order('id', { ascending: false })
				.limit(limit);

			if (beforeId) {
				query = query.lt('id', beforeId);
			}

			const { data, error } = await query;

			if (error) throw error;

			const items = (data || []).reverse();
			const nextBeforeId = items.length > 0 ? items[0].id : null;

			res.json({ items, nextBeforeId });
		} catch (err) {
			console.error('Error fetching messages:', err);
			res.status(500).json({ error: 'Erreur serveur' });
		}
	});

	// Socket.IO middleware to verify Supabase JWT
	io.use(async (socket, next) => {
		const token = socket.handshake.auth.token;
		if (!token) {
			return next(new Error('Authentication error: No token provided'));
		}

		try {
			// Verify token by calling Supabase Auth API
			const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
				headers: {
					'Authorization': `Bearer ${token}`,
					'apikey': SUPABASE_SERVICE_KEY
				}
			});

			if (!response.ok) {
				console.error('Auth error: Token verification failed');
				return next(new Error('Authentication error: Invalid token'));
			}

			const user = await response.json();
			
			if (!user || !user.id) {
				console.error('Auth error: Invalid user data');
				return next(new Error('Authentication error: Invalid token'));
			}

			socket.data.user = {
				id: user.id,
				username: user.user_metadata?.username || user.email?.split('@')[0],
				email: user.email
			};
			next();
		} catch (err) {
			console.error('Auth error:', err);
			next(new Error('Authentication error'));
		}
	});

	// Socket.IO connection handler
	io.on('connection', (socket) => {
		const user = socket.data.user;
		console.log(`User connected: ${user.username} (${user.id})`);

		// Join room
		socket.on('join', async ({ roomId }) => {
			try {
				if (!roomId) return;
				const roomKey = `room:${roomId}`;
				socket.data.roomId = roomId;
				socket.join(roomKey);
				console.log(`User ${user.username} joined room ${roomId}`);
			} catch (err) {
				console.error('Join error:', err);
			}
		});

		// Typing indicator
		socket.on('typing', ({ roomId, isTyping }) => {
			const roomKey = `room:${roomId}`;
			socket.to(roomKey).emit('typing', {
				username: user.username,
				isTyping: !!isTyping
			});
		});

		// Send message
		socket.on('message', async ({ roomId, content }) => {
			try {
				if (!content || String(content).trim().length === 0) return;
				if (!roomId) return;

				// Insert message into Supabase
				const { data, error } = await supabase
					.from('messages')
					.insert({
						room_id: roomId,
						user_id: user.id,
						username: user.username,
						content: content.trim()
					})
					.select()
					.single();

				if (error) {
					console.error('Error inserting message:', error);
					return;
				}

				// Broadcast message to all clients in the room
				const msg = {
					id: data.id,
					roomId: data.room_id,
					userId: data.user_id,
					username: data.username,
					content: data.content,
					createdAt: data.created_at
				};

				const roomKey = `room:${roomId}`;
				io.to(roomKey).emit('message', msg);
			} catch (err) {
				console.error('Message error:', err);
			}
		});

		// Disconnect
		socket.on('disconnect', () => {
			console.log(`User disconnected: ${user.username}`);
		});
	});

	server.listen(PORT, () => {
		console.log(`Server listening on http://localhost:${PORT}`);
		console.log(`Socket.IO server ready`);
	});
}

main().catch((err) => {
	console.error('Fatal error on startup', err);
	process.exit(1);
});
