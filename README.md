# CHAP-APP

Application de chat en temps réel construite avec React et Supabase.

## Stack

- **Frontend**: React (Vite), TailwindCSS, Socket.IO Client
- **Backend**: Node.js, Express, Socket.IO
- **Base de données**: PostgreSQL (Supabase)
- **Authentification**: Supabase Auth
- **Temps réel**: Socket.IO (WebSockets)

## Configuration

### 1. Base de données Supabase

1. Créez un projet sur [Supabase](https://supabase.com)
2. Dans l'éditeur SQL de Supabase, exécutez le script `supabase-schema.sql` pour créer les tables
3. Notez votre URL de projet et vos clés API (anon key et service role key)

### 2. Configuration du serveur

1. Créez un fichier `.env` dans le dossier `server/`:

```bash
PORT=4000
CLIENT_ORIGIN=http://localhost:5173
SUPABASE_URL=https://votre-projet.supabase.co
SUPABASE_SERVICE_KEY=votre-service-role-key
```

2. Installez les dépendances et démarrez le serveur:

```bash
cd server
npm install
npm run dev
```

Le serveur sera disponible sur http://localhost:4000

### 3. Configuration du client

1. Créez un fichier `.env` dans le dossier `client/`:

```bash
VITE_SOCKET_URL=http://localhost:4000
VITE_API_BASE=http://localhost:4000/api
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-clé-anon
```

Les valeurs par défaut sont déjà configurées pour le projet actuel.

2. Installez les dépendances et démarrez l'application:

```bash
cd client
npm install
npm run dev
```

L'application sera disponible sur http://localhost:5173

## Fonctionnalités

- ✅ Authentification avec Supabase Auth (inscription/connexion)
- ✅ Salles de chat multiples
- ✅ Messages en temps réel avec Socket.IO (WebSockets)
- ✅ Historique des messages stocké en PostgreSQL (Supabase)
- ✅ Interface responsive avec TailwindCSS
- ✅ Notifications en temps réel
- ✅ Indicateur de frappe
- ✅ Thème clair/sombre
- ✅ Formulaire d'authentification avec couleurs améliorées

## Structure du projet

```
CHAP-APP/
├── client/                 # Application React
│   ├── src/
│   │   ├── lib/
│   │   │   └── supabase.js    # Configuration Supabase
│   │   ├── api.js             # Fonctions API
│   │   ├── socket.js          # Socket.IO client
│   │   ├── App.jsx            # Composant principal
│   │   └── components/        # Composants React
│   └── .env                   # Variables d'environnement
├── server/                 # Serveur Socket.IO
│   ├── src/
│   │   └── index.js          # Serveur Express + Socket.IO
│   └── .env                  # Variables d'environnement
├── supabase-schema.sql    # Schéma de base de données
└── README.md
```

## Schéma de base de données

Le schéma SQL (`supabase-schema.sql`) crée:

- **rooms**: Salles de chat
- **messages**: Messages avec référence à `auth.users`
- **RLS (Row Level Security)**: Politiques de sécurité pour protéger les données

## Sécurité

- Authentification gérée par Supabase Auth
- Row Level Security (RLS) activée sur toutes les tables
- Les utilisateurs peuvent seulement modifier/supprimer leurs propres messages
- Les messages sont lisibles par tous les utilisateurs authentifiés

## Déploiement

1. Déployez votre backend Socket.IO sur un service comme Railway, Render, ou Heroku
2. Déployez votre frontend sur Vercel, Netlify, ou tout autre hébergeur
3. Configurez les variables d'environnement pour le client et le serveur
4. Assurez-vous que les politiques RLS sont correctement configurées dans Supabase

## Améliorations possibles

- Téléchargement de fichiers
- Émoticônes et réactions
- Messages privés
- Statut en ligne/hors ligne
- Recherche de messages
- Pagination améliorée
- Mise en cache avec Supabase Edge Functions
