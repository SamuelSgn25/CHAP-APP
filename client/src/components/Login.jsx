import { useState } from 'react';

export default function AuthForm({ onLogin, onRegister }) {
	const [mode, setMode] = useState('login'); // 'login' | 'register'
	const [username, setUsername] = useState('');
	const [email, setEmail] = useState('');
	const [identifier, setIdentifier] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	async function submit(e) {
		e.preventDefault();
		setError('');
		try {
			setLoading(true);
			if (mode === 'login') {
				if (!identifier || !password) throw new Error('Champs requis.');
				await onLogin({ identifier, password });
			} else {
				if (!username || username.trim().length < 2) throw new Error('Nom invalide.');
				if (!email || !email.includes('@')) throw new Error('Email valide requis.');
				if (!password || password.length < 6) throw new Error('Mot de passe trop court.');
				await onRegister({ username: username.trim(), email: email.trim(), password });
			}
		} catch (err) {
			setError(err.message || 'Action échouée.');
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="bg-white/90 backdrop-blur dark:bg-gray-900/90 border dark:border-gray-800 p-8 rounded-2xl shadow-xl w-[440px]">
			<div className="flex items-center justify-between mb-6">
				<div className="flex items-center gap-3">
					<div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
						C
					</div>
					<div>
						<div className="text-lg font-semibold">CHAP-APP</div>
						<div className="text-xs text-gray-500 dark:text-gray-400">
							Chat en temps réel, simple et rapide
						</div>
					</div>
				</div>
				<button
					onClick={() => setMode((m) => (m === 'login' ? 'register' : 'login'))}
					className="text-sm text-blue-600 hover:underline"
				>
					{mode === 'login' ? "Créer un compte" : 'Déjà inscrit ?'}
				</button>
			</div>

			<form onSubmit={submit} className="space-y-4">
				{mode === 'register' ? (
					<>
						<div>
							<label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">Nom d'utilisateur</label>
							<input
								value={username}
								onChange={(e) => setUsername(e.target.value)}
								className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
								placeholder="Votre pseudo"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">Email *</label>
							<input
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
								className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
								placeholder="vous@exemple.com"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">Mot de passe</label>
							<input
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
								placeholder="Minimum 6 caractères"
							/>
						</div>
					</>
				) : (
					<>
						<div>
							<label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">Email</label>
							<input
								type="email"
								value={identifier}
								onChange={(e) => setIdentifier(e.target.value)}
								className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
								placeholder="vous@exemple.com"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">Mot de passe</label>
							<input
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
								placeholder="Votre mot de passe"
							/>
						</div>
					</>
				)}
				{error && <div className="text-red-600 dark:text-red-400 text-sm font-medium bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg border border-red-200 dark:border-red-800">{error}</div>}
				<button
					type="submit"
					disabled={loading}
					className="mt-2 w-full bg-blue-600 text-white rounded-lg px-4 py-2.5 font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
				>
					{loading ? '...' : mode === 'login' ? 'Connexion' : 'Créer le compte'}
				</button>
				<div className="text-[11px] text-gray-500 dark:text-gray-400 text-center">
					En continuant, vous acceptez nos conditions d’utilisation.
				</div>
			</form>
		</div>
	);
}


