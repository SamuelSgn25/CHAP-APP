# 🚀 Quick Start Guide - CHAP-APP

## Installation & Lancement

### Pour Linux/macOS :
```bash
chmod +x start.sh
./start.sh
```

### Pour Windows :
```cmd
start.cmd
```

### Ou manuellement :

**Terminal 1 - Backend** :
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend** :
```bash
cd client
npm run dev
```

## Accès à l'application

- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:4000/api
- **Socket.IO** : http://localhost:4000

## Utilisateurs de Test

Si vous avez exécuté le seeding, voici les utilisateurs disponibles :

| Username | Email | Password |
|----------|-------|----------|
| Alice | alice@example.com | Password123! |
| Bob | bob@example.com | Password123! |
| Charlie | charlie@example.com | Password123! |
| Diana | diana@example.com | Password123! |
| Eve | eve@example.com | Password123! |

## Créer des Utilisateurs de Test

```bash
cd server
npm run seed:users        # Crée les utilisateurs
npm run seed:messages     # Ajoute des messages de test
npm run seed              # Crée les deux
```

## Architecture

```
CHAP-APP/
├── client/                 # Frontend React/Vite
│   ├── src/
│   │   ├── components/     # Composants React
│   │   ├── lib/           # Librairies (Supabase)
│   │   ├── api.js         # Fonctions API
│   │   ├── socket.js      # Socket.IO client
│   │   └── App.jsx        # App principale
│   └── .env               # Variables d'environnement client
│
├── server/                # Backend Node.js/Express
│   ├── src/
│   │   ├── index.js       # Serveur principal + Socket.IO
│   │   ├── seedUsers.js   # Script seeding utilisateurs
│   │   ├── seedMessages.js # Script seeding messages
│   │   └── db.js          # Gestion base de données
│   └── .env               # Variables d'environnement serveur
│
├── CONFIG.md              # Guide configuration
└── start.sh/cmd           # Scripts de démarrage
```

## Flux de Communication

```
Frontend (React)
    ↓
    ├─→ HTTP REST API (Express)
    │    ├─→ GET /api/rooms
    │    └─→ GET /api/rooms/:roomId/messages
    │
    └─→ WebSocket (Socket.IO)
         ├─→ join
         ├─→ message
         ├─→ typing
         └─→ disconnect

Base de données (Supabase PostgreSQL)
    ↓
Tables:
  - rooms (salons de chat)
  - messages (messages)
  - auth.users (utilisateurs Supabase Auth)
```

## Troubleshooting

### Le frontend ne se connecte pas au backend
- Vérifiez que le backend tourne sur `http://localhost:4000`
- Vérifiez les variables `VITE_API_BASE` et `VITE_SOCKET_URL` dans `client/.env`
- Vérifiez `CLIENT_ORIGIN` dans `server/.env` (doit être `http://localhost:5173`)

### Erreur d'authentification
- Assurez-vous d'avoir les bonnes clés Supabase dans les fichiers `.env`
- Vérifiez que l'utilisateur est bien confirmé dans Supabase Auth

### Pas de messages visibles
- Vérifiez que `supabase-schema.sql` a été exécuté
- Lancez `npm run seed` pour créer les messages de test

### Port déjà en utilisation
- Frontend : Changez le port dans `client/vite.config.js`
- Backend : Changez `PORT` dans `server/.env`

## 📚 Ressources

- [Supabase Documentation](https://supabase.com/docs)
- [Socket.IO Documentation](https://socket.io/docs)
- [Vite Documentation](https://vitejs.dev)
- [Express Documentation](https://expressjs.com)
