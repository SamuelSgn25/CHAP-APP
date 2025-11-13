import { io } from 'socket.io-client';
import { supabase } from './lib/supabase.js';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000';

let socket = null;

export async function getSocket() {
	if (socket && socket.connected) {
		return socket;
	}

	// Get current session token
	const { data: { session } } = await supabase.auth.getSession();
	const token = session?.access_token || null;

	if (!token) {
		throw new Error('No authentication token found. Please login first.');
	}

	socket = io(SOCKET_URL, {
		auth: {
			token: token
		},
		autoConnect: true
	});

	// Re-authenticate on reconnect
	socket.on('disconnect', async () => {
		const { data: { session: newSession } } = await supabase.auth.getSession();
		if (newSession?.access_token) {
			socket.auth = { token: newSession.access_token };
		}
	});

	return socket;
}

export function disconnectSocket() {
	if (socket) {
		socket.disconnect();
		socket = null;
	}
}
