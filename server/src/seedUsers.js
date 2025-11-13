import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://kkfnqujjdtaseerrkktr.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtrZm5xdWpqZHRhc2VlcnJra3RyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NjQwMDAsImV4cCI6MjA3ODQ0MDAwMH0.F8X_nJlQrTwlRe4b_BDOlxjajPvjZKaUDHkiZcadXhs';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

const testUsers = [
	{
		email: 'alice@example.com',
		password: 'Password123!',
		username: 'Alice'
	},
	{
		email: 'bob@example.com',
		password: 'Password123!',
		username: 'Bob'
	},
	{
		email: 'charlie@example.com',
		password: 'Password123!',
		username: 'Charlie'
	},
	{
		email: 'diana@example.com',
		password: 'Password123!',
		username: 'Diana'
	},
	{
		email: 'eve@example.com',
		password: 'Password123!',
		username: 'Eve'
	}
];

async function seedUsers() {
	console.log('🌱 Starting user seeding...\n');

	for (const user of testUsers) {
		try {
			console.log(`Creating user: ${user.username} (${user.email})`);

			// Check if user already exists
			const { data: existingUser, error: fetchError } = await supabase.auth.admin.listUsers();
			const userExists = existingUser?.users?.some(u => u.email === user.email);

			if (userExists) {
				console.log(`  ⚠️  User already exists, skipping...\n`);
				continue;
			}

			// Create user in Supabase Auth
			const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
				email: user.email,
				password: user.password,
				user_metadata: {
					username: user.username
				},
				email_confirm: true
			});

			if (authError) {
				console.error(`  ❌ Error creating auth user:`, authError);
				continue;
			}

			console.log(`  ✅ Auth user created (ID: ${authUser.user.id})`);
			console.log(`  📧 Email: ${user.email}`);
			console.log(`  🔑 Password: ${user.password}\n`);

		} catch (error) {
			console.error(`Error processing user ${user.username}:`, error);
		}
	}

	console.log('✨ User seeding complete!');
	console.log('\n📝 Test Credentials:');
	console.log('─'.repeat(50));
	testUsers.forEach(user => {
		console.log(`Username: ${user.username}`);
		console.log(`Email:    ${user.email}`);
		console.log(`Password: ${user.password}`);
		console.log('─'.repeat(50));
	});
}

// Run the seeding function
seedUsers().catch((error) => {
	console.error('Fatal error:', error);
	process.exit(1);
});
