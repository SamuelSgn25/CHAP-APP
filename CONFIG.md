# Configuration Guide - CHAP-APP

## Environment Variables Setup

### Frontend (Client)

Le fichier `.env` du client (`client/.env`) contient les variables d'environnement pour le frontend Vite.

**Variables disponibles :**

- `VITE_API_BASE` - URL de base pour les requêtes API REST
  - Default: `http://localhost:4000/api`
  - Production: Votre URL de backend de production

- `VITE_SOCKET_URL` - URL du serveur Socket.IO
  - Default: `http://localhost:4000`
  - Production: Votre URL de backend de production

- `VITE_SUPABASE_URL` - URL de votre projet Supabase
  - Example: `https://your-project.supabase.co`

- `VITE_SUPABASE_ANON_KEY` - Clé anonyme Supabase (publique)
  - Trouvable dans les paramètres Supabase

### Backend (Server)

Le fichier `.env` du serveur (`server/.env`) contient les variables d'environnement pour le serveur Node.js.

**Variables disponibles :**

- `PORT` - Port sur lequel le serveur écoute
  - Default: `4000`

- `CLIENT_ORIGIN` - Origine du client pour CORS
  - Default: `http://localhost:5173`
  - Production: Votre URL du frontend de production

- `SUPABASE_URL` - URL de votre projet Supabase
- `SUPABASE_SERVICE_KEY` - Clé de service Supabase (à garder secrète!)
- `SUPABASE_ANON_KEY` - Clé anonyme Supabase

- `DATABASE_URL` - Chaîne de connexion PostgreSQL Supabase
  - Format: `postgresql://user:password@host:port/database`

- `PGSSL` - Activer SSL pour PostgreSQL
  - Default: `true`

- `JWT_SECRET` - Secret pour JWT (à changer en production!)

## Quick Start

1. **Installer les dépendances**
   ```bash
   npm install
   cd client && npm install && cd ..
   cd server && npm install && cd ..
   ```

2. **Lancer le backend**
   ```bash
   cd server
   npm run dev
   ```

3. **Dans un autre terminal, lancer le frontend**
   ```bash
   cd client
   npm run dev
   ```

4. **Seeder les utilisateurs de test (optionnel)**
   ```bash
   cd server
   npm run seed
   ```

## Configuration Supabase

Si vous ne l'avez pas fait, exécutez le schéma SQL dans votre projet Supabase :

1. Allez à Supabase Dashboard > SQL Editor
2. Copiez le contenu de `supabase-schema.sql`
3. Exécutez la requête

## Notes de Sécurité

⚠️ **IMPORTANT** :
- Ne commitez **JAMAIS** le fichier `.env` qui contient vos clés secrètes
- Utilisez `git` pour vérifier que `.env` est dans `.gitignore`
- Conservez `.env.example` pour documenter les variables requises
- En production, utilisez un gestionnaire de secrets approprié (AWS Secrets Manager, etc.)
