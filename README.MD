# MyChat

Une application web de chat en ligne moderne et performante, développée avec les technologies les plus récentes.

## 🚀 Caractéristiques

- **Chat en temps réel** - Communication instantanée via WebSockets
- **Interface moderne** - Design épuré avec Tailwind CSS
- **Responsive** - Compatible avec tous les appareils
- **Gestion des utilisateurs** - Authentification et profils
- **Notifications** - Alertes en temps réel
- **Salons de discussion** - Créez et rejoignez des salons

## 🛠️ Stack Technologique

### Frontend
- **React JS** - Bibliothèque JavaScript pour l'interface utilisateur
- **Tailwind CSS** - Framework CSS utilitaire pour le styling

### Backend
- **Node.js** - Runtime JavaScript côté serveur
- **Express.js** - Framework web minimaliste et flexible
- **Socket.IO** - Bibliothèque pour la communication bidirectionnelle en temps réel (WebSockets)

## 📋 Prérequis

- Node.js (v14 ou supérieur)
- npm ou yarn
- Un navigateur moderne

## 🔧 Installation

1. **Cloner le repository**
```bash
git clone https://github.com/SamuelSgn25/MyChat.git
cd MyChat
```

2. **Installer les dépendances backend**
```bash
cd server
npm install
```

3. **Installer les dépendances frontend**
```bash
cd client
npm install
```

## ⚙️ Configuration

1. **Créer un fichier `.env`** dans le dossier `server` (voir `.env.example`):
```
PORT=5000
NODE_ENV=development
```

2. **Créer un fichier `.env.local`** dans le dossier `client` (voir `.env.example`):
```
REACT_APP_SERVER_URL=http://localhost:5000
```

## 🚀 Démarrage

### Mode développement

**Terminal 1 - Backend**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend**
```bash
cd client
npm start
```

L'application sera disponible sur `http://localhost:3000`

### Mode production

```bash
# Backend
cd server
npm run build
npm start

# Frontend
cd client
npm run build
npm start
```

## 📁 Structure du projet

```
MyChat/
├── server/
│   ├── src/
│   │   ├── index.js
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── models/
│   ├── package.json
│   └── .env.example
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── App.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## 🔐 Sécurité

- Variables d'environnement sensibles dans `.env`
- Validation des données côté serveur
- CORS configuré correctement
- Protection contre les injections

## 📝 Utilisation

1. **Créer un compte** ou se connecter
2. **Rejoindre un salon** existant ou en créer un nouveau
3. **Envoyer des messages** en temps réel
4. **Voir les utilisateurs** connectés

## 🐛 Signaler un bug

Créez une issue dans le [GitHub repository](https://github.com/samuelsgn/MyChat/issues)

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails

## 👨‍💻 Auteur

**Samuel SOGLOHOUN** - [GitHub](https://github.com/samuelsgn)

## 🙏 Remerciements

- [React](https://reactjs.org/)
- [Express](https://expressjs.com/)
- [Socket.IO](https://socket.io/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Fait avec ❤️ par Samuel SOGLOHOUN**