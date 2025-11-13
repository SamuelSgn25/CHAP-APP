import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://kkfnqujjdtaseerrkktr.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtrZm5xdWpqZHRhc2VlcnJra3RyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NjQwMDAsImV4cCI6MjA3ODQ0MDAwMH0.F8X_nJlQrTwlRe4b_BDOlxjajPvjZKaUDHkiZcadXhs';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

const testMessages = [
	{ room: 'Général', username: 'Alice', content: 'Bonjour à tous! 👋' },
	{ room: 'Général', username: 'Bob', content: 'Salut Alice! Ça va?' },
	{ room: 'Général', username: 'Charlie', content: 'Hello tout le monde!' },
	{ room: 'Tech', username: 'Diana', content: 'Qui travaille sur du TypeScript?' },
	{ room: 'Tech', username: 'Eve', content: 'Moi! J\'aime bien TypeScript' },
	{ room: 'Tech', username: 'Alice', content: 'Vous utilisez quel framework?' },
	{ room: 'Détente', username: 'Bob', content: 'Quelqu\'un pour jouer aux jeux?' },
	{ room: 'Détente', username: 'Charlie', content: 'Oui! Lequel?' },
	{ room: 'Détente', username: 'Diana', content: 'Les échecs, ça vous dit?' }
];

async function seedMessages() {
	console.log('🌱 Starting message seeding...\n');

	try {
		// Get all users
		const { data: authUsers, error: usersError } = await supabase.auth.admin.listUsers();
		if (usersError) {
			console.error('Error fetching users:', usersError);
			return;
		}

		// Create a mapping of username to user ID
		const userMap = {};
		authUsers.users.forEach(user => {
			const username = user.user_metadata?.username || user.email?.split('@')[0];
			userMap[username] = user.id;
		});

		console.log(`Found ${Object.keys(userMap).length} users\n`);

		// Get rooms
		const { data: rooms, error: roomsError } = await supabase
			.from('rooms')
			.select('id, name');

		if (roomsError) {
			console.error('Error fetching rooms:', roomsError);
			return;
		}

		const roomMap = {};
		rooms.forEach(room => {
			roomMap[room.name] = room.id;
		});

		console.log(`Found ${Object.keys(roomMap).length} rooms\n`);

		// Check if messages already exist
		const { data: existingMessages } = await supabase
			.from('messages')
			.select('id')
			.limit(1);

		if (existingMessages && existingMessages.length > 0) {
			console.log('⚠️  Messages already exist in database, skipping seeding...\n');
			return;
		}

		// Insert test messages
		let successCount = 0;
		for (const msg of testMessages) {
			const userId = userMap[msg.username];
			const roomId = roomMap[msg.room];

			if (!userId) {
				console.warn(`⚠️  User not found: ${msg.username}`);
				continue;
			}

			if (!roomId) {
				console.warn(`⚠️  Room not found: ${msg.room}`);
				continue;
			}

			const { error } = await supabase
				.from('messages')
				.insert({
					room_id: roomId,
					user_id: userId,
					username: msg.username,
					content: msg.content
				});

			if (error) {
				console.error(`  ❌ Error creating message:`, error);
			} else {
				console.log(`✅ Message added: [${msg.room}] ${msg.username}: "${msg.content}"`);
				successCount++;
			}
		}

		console.log(`\n✨ Message seeding complete! Added ${successCount}/${testMessages.length} messages`);

	} catch (error) {
		console.error('Fatal error:', error);
		process.exit(1);
	}
}

seedMessages().catch((error) => {
	console.error('Fatal error:', error);
	process.exit(1);
});
