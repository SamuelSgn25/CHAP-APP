import { useEffect, useState } from 'react';
import { listRooms, getCurrentUser, logout as supabaseLogout } from './api.js';
import { supabase } from './lib/supabase.js';
import AuthForm from './components/Login.jsx';
import AuthHero from './components/AuthHero.jsx';
import RoomList from './components/RoomList.jsx';
import Chat from './components/Chat.jsx';

export default function App() {
	const [user, setUser] = useState(null);
	const [dark, setDark] = useState(() => localStorage.getItem('chat_theme') === 'dark');
	const [rooms, setRooms] = useState([]);
	const [roomId, setRoomId] = useState(null);
	const [loading, setLoading] = useState(true);

	// Check for existing session on mount
	useEffect(() => {
		async function init() {
			try {
				const currentUser = await getCurrentUser();
				setUser(currentUser);
			} catch (error) {
				console.error('Error getting user:', error);
			} finally {
				setLoading(false);
			}
		}
		init();

		// Listen for auth state changes
		const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
			if (session) {
				const currentUser = await getCurrentUser();
				setUser(currentUser);
			} else {
				setUser(null);
			}
		});

		return () => {
			subscription.unsubscribe();
		};
	}, []);

	useEffect(() => {
		async function loadRooms() {
			try {
				const roomList = await listRooms();
				setRooms(roomList);
			} catch (error) {
				console.error('Error loading rooms:', error);
			}
		}
		if (user) {
			loadRooms();
		}
	}, [user]);

	function persistAuth({ token, user: u }) {
		setUser(u);
	}

	async function handleLogin({ identifier, password }) {
		const { login } = await import('./api.js');
		const res = await login({ identifier, password });
		persistAuth(res);
	}

	async function handleRegister({ username, email, password }) {
		const { register } = await import('./api.js');
		const res = await register({ username, email, password });
		persistAuth(res);
	}

	async function handleLogout() {
		await supabaseLogout();
		setUser(null);
		localStorage.removeItem('chat_user');
	}

	useEffect(() => {
		document.documentElement.classList.toggle('dark', dark);
		localStorage.setItem('chat_theme', dark ? 'dark' : 'light');
	}, [dark]);

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
				<div className="text-gray-500 dark:text-gray-400">Chargement...</div>
			</div>
		);
	}

	if (!user) {
		return (
			<div className="min-h-screen grid lg:grid-cols-2 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
				<AuthHero />
				<div className="flex items-center justify-center p-8">
					<AuthForm onLogin={handleLogin} onRegister={handleRegister} />
				</div>
			</div>
		);
	}

	return (
		<div className={`h-screen flex ${dark ? 'dark' : ''} dark:bg-gray-900 dark:text-gray-100`}>
			<aside className="w-72 border-r bg-white dark:bg-gray-900 dark:border-gray-800">
				<div className="p-4 border-b dark:border-gray-800 flex items-center justify-between">
					<div className="font-bold">CHAP-APP</div>
					<button
						className="text-sm px-2 py-1 rounded border dark:border-gray-700"
						onClick={() => setDark((d) => !d)}
					>
						{dark ? 'Clair' : 'Sombre'}
					</button>
				</div>
				<div className="p-4 border-b dark:border-gray-800 flex items-center gap-3">
					<div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center">
						{user.username?.slice(0, 1).toUpperCase() || 'U'}
					</div>
					<div className="flex-1">
						<div className="font-semibold">{user.username}</div>
						<div className="text-xs text-gray-500 dark:text-gray-400">En ligne</div>
					</div>
					<button onClick={handleLogout} className="text-sm text-red-600">
						Quitter
					</button>
				</div>
				<RoomList rooms={rooms} selectedId={roomId} onSelect={setRoomId} />
			</aside>
			<main className="flex-1 bg-gray-50 dark:bg-gray-950">
				{roomId ? (
					<Chat roomId={roomId} />
				) : (
					<div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
						Sélectionnez une salle
					</div>
				)}
			</main>
		</div>
	);
}
