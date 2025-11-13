export default function AuthHero() {
	return (
		<div className="hidden lg:flex flex-col justify-center p-12 text-white relative overflow-hidden min-h-[520px]">
			<div className="absolute inset-0 bg-gradient-to-br from-sky-500 via-indigo-500 to-fuchsia-500"></div>
			<div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
			<div className="absolute -bottom-24 -left-24 w-[32rem] h-[32rem] bg-white/10 rounded-full blur-3xl"></div>
			<div className="relative z-10 max-w-lg">
				<div className="flex items-center gap-3 mb-6">
					<div className="w-10 h-10 rounded-lg bg-white text-sky-600 font-bold flex items-center justify-center">
						C
					</div>
					<div className="text-2xl font-bold">CHAP-APP</div>
				</div>
				<h2 className="text-4xl font-extrabold leading-tight">
					Discussion en temps réel, simple et efficace.
				</h2>
				<p className="mt-4 text-white/90">
					Rejoignez vos équipes, échangez en direct, partagez vos idées. Des salons multiples, des notifications, et une expérience fluide.
				</p>
				<ul className="mt-6 space-y-2 text-white/90">
					<li>• Messages en temps réel</li>
					<li>• Salles de chat multiples</li>
					<li>• Historique persistant</li>
					<li>• Mode sombre</li>
				</ul>
			</div>
		</div>
	);
}


