import { useEffect, useRef, useState } from 'react';
import { listRoomMessages, getCurrentUser } from '../api.js';
import { getSocket } from '../socket.js';
import MessageList from './MessageList.jsx';
import MessageInput from './MessageInput.jsx';

export default function Chat({ roomId }) {
	const [messages, setMessages] = useState([]);
	const [nextBeforeId, setNextBeforeId] = useState(null);
	const [typingUser, setTypingUser] = useState('');
	const [user, setUser] = useState(null);
	const [socket, setSocket] = useState(null);
	const notifiedRef = useRef(false);

	useEffect(() => {
		async function init() {
			const currentUser = await getCurrentUser();
			setUser(currentUser);
			try {
				const s = await getSocket();
				setSocket(s);
			} catch (error) {
				console.error('Error connecting socket:', error);
			}
		}
		init();
	}, []);

	useEffect(() => {
		async function loadInitial() {
			const res = await listRoomMessages(roomId, { limit: 30 });
			setMessages(res.items);
			setNextBeforeId(res.nextBeforeId);
		}
		loadInitial();
	}, [roomId]);

	// Join room and set up Socket.IO listeners
	useEffect(() => {
		if (!user || !socket || !socket.connected) return;

		// Join room
		socket.emit('join', { roomId });

		// Listen for new messages
		function onMessage(msg) {
			if (msg.roomId !== roomId) return;
			setMessages((prev) => {
				// Avoid duplicates
				if (prev.some((m) => m.id === msg.id)) return prev;
				return [...prev, msg];
			});

			// Show notification if tab is hidden
			if (document.hidden && Notification.permission === 'granted' && msg.username !== user?.username) {
				new Notification(`${msg.username}`, { body: msg.content });
			}
		}

		// Listen for typing indicators
		function onTyping({ username, isTyping }) {
			if (isTyping && username !== user?.username) {
				setTypingUser(username);
			} else {
				setTypingUser((curr) => (curr === username ? '' : curr));
			}
		}

		socket.on('message', onMessage);
		socket.on('typing', onTyping);

		return () => {
			if (socket) {
				socket.off('message', onMessage);
				socket.off('typing', onTyping);
			}
		};
	}, [socket, roomId, user]);

	useEffect(() => {
		if (!notifiedRef.current && 'Notification' in window) {
			Notification.requestPermission();
			notifiedRef.current = true;
		}
	}, []);

	async function loadMore() {
		if (!nextBeforeId) return;
		const res = await listRoomMessages(roomId, { beforeId: nextBeforeId, limit: 30 });
		setMessages((prev) => [...res.items, ...prev]);
		setNextBeforeId(res.nextBeforeId);
	}

	function handleSend(content) {
		if (!user || !socket) return;
		socket.emit('message', { roomId, content });
	}

	function handleTyping(isTyping) {
		if (!user || !socket) return;
		socket.emit('typing', { roomId, isTyping });
	}

	if (!user) {
		return (
			<div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
				Chargement...
			</div>
		);
	}

	return (
		<div className="h-full flex flex-col">
			<div className="p-3 border-b bg-white dark:bg-gray-900 dark:border-gray-800 flex items-center justify-between">
				<div className="font-semibold">Salle #{roomId}</div>
				<button
					onClick={loadMore}
					className="text-sm text-blue-600 hover:underline disabled:text-gray-400"
					disabled={!nextBeforeId}
				>
					{nextBeforeId ? 'Charger plus' : 'Tous les messages chargés'}
				</button>
			</div>
			<MessageList messages={messages} typingUser={typingUser} currentUsername={user.username} />
			<MessageInput onSend={handleSend} onTyping={handleTyping} />
		</div>
	);
}
