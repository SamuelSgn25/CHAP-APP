import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://kkfnqujjdtaseerrkktr.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtrZm5xdWpqZHRhc2VlcnJra3RyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NjQwMDAsImV4cCI6MjA3ODQ0MDAwMH0.F8X_nJlQrTwlRe4b_BDOlxjajPvjZKaUDHkiZcadXhs';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
	realtime: {
		params: {
			eventsPerSecond: 10
		}
	}
});

