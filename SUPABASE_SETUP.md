# Configuration Supabase pour CHAP-APP

## Étapes de configuration

### 1. Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com) et créez un compte
2. Créez un nouveau projet
3. Notez votre URL de projet et votre clé API anon

### 2. Exécuter le schéma SQL

1. Dans votre projet Supabase, allez dans **SQL Editor**
2. Ouvrez le fichier `supabase-schema.sql`
3. Exécutez tout le script SQL
4. Vérifiez que les tables `rooms` et `messages` ont été créées

### 3. Activer Realtime

1. Dans Supabase, allez dans **Database** > **Replication**
2. Trouvez la table `messages`
3. Activez la réplication pour la table `messages`
4. Ou exécutez cette commande SQL si ce n'est pas déjà fait:
   ```sql
   ALTER PUBLICATION supabase_realtime ADD TABLE messages;
   ```

### 4. Vérifier les politiques RLS

1. Dans **Authentication** > **Policies**, vérifiez que les politiques RLS sont actives
2. Les politiques devraient permettre:
   - Lecture de toutes les salles (rooms)
   - Lecture de tous les messages
   - Insertion de messages pour les utilisateurs authentifiés
   - Modification/suppression uniquement de ses propres messages

### 5. Configurer le client

1. Créez un fichier `.env` dans le dossier `client/`:
   ```bash
   VITE_SUPABASE_URL=https://votre-projet.supabase.co
   VITE_SUPABASE_ANON_KEY=votre-clé-anon
   ```

2. Les valeurs par défaut sont déjà configurées dans `client/src/lib/supabase.js` pour le projet actuel

### 6. Tester l'application

1. Installez les dépendances:
   ```bash
   cd client
   npm install
   ```

2. Démarrez l'application:
   ```bash
   npm run dev
   ```

3. Inscrivez-vous avec un email valide et un nom d'utilisateur
4. Créez ou rejoignez une salle de chat
5. Testez l'envoi de messages en temps réel

## Dépannage

### Erreur "relation does not exist"
- Vérifiez que vous avez exécuté le schéma SQL dans Supabase
- Vérifiez que les tables `rooms` et `messages` existent

### Messages ne s'affichent pas en temps réel
- Vérifiez que Realtime est activé pour la table `messages`
- Vérifiez que vous êtes authentifié
- Vérifiez les politiques RLS

### Erreur d'authentification
- Vérifiez que votre clé API anon est correcte
- Vérifiez que l'email utilisé est valide
- Vérifiez les logs dans la console du navigateur

### Erreur "permission denied"
- Vérifiez que les politiques RLS sont correctement configurées
- Vérifiez que vous êtes authentifié
- Vérifiez que vous avez les permissions nécessaires

## Notes importantes

- L'email est **requis** pour l'inscription (Supabase Auth l'exige)
- Le nom d'utilisateur est stocké dans les métadonnées de l'utilisateur
- Les messages sont automatiquement synchronisés en temps réel via Supabase Realtime
- Les politiques RLS garantissent que seuls les utilisateurs authentifiés peuvent envoyer des messages

