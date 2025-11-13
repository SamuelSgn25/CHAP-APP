import { useEffect, useRef, useState } from 'react';

export default function MessageInput({ onSend, onTyping }) {
	const [value, setValue] = useState('');
	const typingTimeout = useRef(null);

	useEffect(() => {
		return () => clearTimeout(typingTimeout.current);
	}, []);

	function handleChange(e) {
		setValue(e.target.value);
		onTyping(true);
		clearTimeout(typingTimeout.current);
		typingTimeout.current = setTimeout(() => onTyping(false), 1000);
	}

	function submit(e) {
		e.preventDefault();
		const text = value.trim();
		if (!text) return;
		onSend(text);
		setValue('');
		onTyping(false);
	}

	return (
		<form onSubmit={submit} className="p-3 border-t bg-white dark:bg-gray-900 dark:border-gray-800 flex gap-2">
			<input
				value={value}
				onChange={handleChange}
				placeholder="Votre message..."
				className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring dark:bg-gray-900 dark:border-gray-700"
			/>
			<button className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700">
				Envoyer
			</button>
		</form>
	);
}


