import { supabase } from './lib/supabase.js';

// Auth functions using Supabase Auth
export async function register({ username, email, password }) {
	// Validate email is provided (Supabase requires it)
	if (!email || !email.includes('@')) {
		throw new Error('Email valide requis');
	}

	// Create auth user
	const { data: authData, error: authError } = await supabase.auth.signUp({
		email: email.trim(),
		password,
		options: {
			data: {
				username: username.trim()
			}
		}
	});

	if (authError) {
		// Handle specific Supabase errors
		if (authError.message.includes('already registered')) {
			throw new Error('Cet email est déjà enregistré');
		}
		throw new Error(authError.message || 'Inscription échouée');
	}

	if (!authData.user) throw new Error('Erreur lors de la création du compte');

	return {
		token: authData.session?.access_token || null,
		user: {
			id: authData.user.id,
			username: authData.user.user_metadata?.username || username,
			email: authData.user.email
		}
	};
}

export async function login({ identifier, password }) {
	// Try to login with email
	const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
		email: identifier,
		password
	});

	if (authError) {
		throw new Error('Email ou mot de passe incorrect');
	}

	if (!authData.user) throw new Error('Connexion échouée');

	return {
		token: authData.session?.access_token || null,
		user: {
			id: authData.user.id,
			username: authData.user.user_metadata?.username || authData.user.email?.split('@')[0],
			email: authData.user.email
		}
	};
}

export async function getCurrentUser() {
	const { data: { session } } = await supabase.auth.getSession();
	if (!session) return null;

	const { data: { user } } = await supabase.auth.getUser();
	if (!user) return null;

	return {
		id: user.id,
		username: user.user_metadata?.username || user.email?.split('@')[0],
		email: user.email
	};
}

export async function logout() {
	await supabase.auth.signOut();
}

// Rooms - fetch from backend API
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

async function authHeaders() {
	const { data: { session } } = await supabase.auth.getSession();
	return session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {};
}

export async function listRooms() {
	const res = await fetch(`${API_BASE}/rooms`, {
		headers: await authHeaders()
	});
	if (!res.ok) throw new Error('Erreur chargement salles');
	return res.json();
}

// Messages - fetch from backend API
export async function listRoomMessages(roomId, { limit = 30, beforeId } = {}) {
	const params = new URLSearchParams();
	if (limit) params.set('limit', String(limit));
	if (beforeId) params.set('beforeId', String(beforeId));

	const res = await fetch(`${API_BASE}/rooms/${roomId}/messages?` + params.toString(), {
		headers: await authHeaders()
	});
	if (!res.ok) throw new Error('Erreur chargement messages');
	return res.json();
}
