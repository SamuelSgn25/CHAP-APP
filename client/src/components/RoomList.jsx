export default function RoomList({ rooms, selectedId, onSelect }) {
	return (
		<ul className="p-2 space-y-1">
			{rooms.map((r) => (
				<li key={r.id}>
					<button
						onClick={() => onSelect(r.id)}
						className={`w-full text-left px-3 py-2 rounded flex items-center gap-2 ${
							selectedId === r.id
								? 'bg-blue-600 text-white'
								: 'hover:bg-gray-100 dark:hover:bg-gray-800'
						}`}
					>
						<span className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs">
							#{r.id}
						</span>
						{r.name}
					</button>
				</li>
			))}
		</ul>
	);
}


