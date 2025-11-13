import { useEffect, useRef } from 'react';

export default function MessageList({ messages, typingUser, currentUsername }) {
	const bottomRef = useRef(null);
	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages]);

	return (
		<div className="flex-1 overflow-y-auto p-4 space-y-2">
			{messages.map((m) => {
				const mine = m.username === currentUsername;
				return (
					<div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
						{!mine && (
							<div className="w-8 h-8 mr-2 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs">
								{m.username.slice(0, 1).toUpperCase()}
							</div>
						)}
						<div className="max-w-[70%]">
							<div className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">
								{m.username}{' '}
								<span className="text-gray-400">
									{new Date(m.createdAt).toLocaleTimeString()}
								</span>
							</div>
							<div
								className={`px-3 py-2 rounded-2xl ${
									mine
										? 'bg-blue-600 text-white rounded-br-sm'
										: 'bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-bl-sm'
								}`}
							>
								{m.content}
							</div>
						</div>
						{mine && (
							<div className="w-8 h-8 ml-2 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
								{m.username.slice(0, 1).toUpperCase()}
							</div>
						)}
					</div>
				);
			})}
			{typingUser && (
				<div className="text-sm text-gray-500 dark:text-gray-400 italic">
					{typingUser} est en train d’écrire...
				</div>
			)}
			<div ref={bottomRef} />
		</div>
	);
}


