# ⚡ Guide de Démarrage Rapide - Ta3lmi

Lancez la plateforme Ta3lmi en 5 minutes !

## 📋 Prérequis

Assurez-vous d'avoir installé :
- **Node.js 18+** : https://nodejs.org
- **MySQL 8+** : https://dev.mysql.com/downloads/ (ou utilisez Docker)
- **Git** : https://git-scm.com

## 🚀 Installation en 5 Étapes

### 1️⃣ Extraire le ZIP et Installer les Dépendances

```bash
# Extraire le fichier ZIP
unzip ta3lmi-complete-platform.zip
cd ta3lmi

# Installer les dépendances root
npm install

# Installer client
cd client
npm install

# Installer server
cd ../server
npm install
```

### 2️⃣ Configurer la Base de Données

#### Option A: MySQL Local

```bash
# Créer la base de données
mysql -u root -p
CREATE DATABASE ta3lmi;
EXIT;
```

#### Option B: Docker (Recommandé)

```bash
# Lancer MySQL avec Docker
docker run --name ta3lmi-mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=ta3lmi \
  -e MYSQL_USER=ta3lmi_user \
  -e MYSQL_PASSWORD=ta3lmi_pass \
  -p 3306:3306 \
  -d mysql:8.0
```

### 3️⃣ Configurer les Variables d'Environnement

#### Server (.env)

```bash
cd server
cp .env.example .env

# Éditer .env avec vos valeurs:
nano .env  # ou votre éditeur préféré
```

**Configuration minimale pour démarrage rapide:**

```env
# Base de données
DATABASE_URL="mysql://ta3lmi_user:ta3lmi_pass@localhost:3306/ta3lmi"

# JWT (générer une clé aléatoire)
JWT_SECRET="ta3lmi-secret-key-change-this-in-production-12345678"
JWT_EXPIRES_IN="7d"

# Server
PORT=5000
NODE_ENV="development"

# OpenAI (optionnel pour test sans IA)
OPENAI_API_KEY="sk-your-key-here-or-leave-empty-for-now"
OPENAI_MODEL="gpt-4-turbo-preview"

# CORS
CORS_ORIGIN="http://localhost:3000"
```

#### Client (.env)

```bash
cd ../client
cp .env.example .env

# Configuration:
nano .env
```

```env
VITE_API_URL=http://localhost:5000/api
VITE_ENV=development
```

### 4️⃣ Initialiser la Base de Données avec Prisma

```bash
cd ../server

# Générer le client Prisma
npm run prisma:generate

# Créer les tables
npm run prisma:migrate

# (Optionnel) Ouvrir Prisma Studio pour voir les tables
npm run prisma:studio
```

### 5️⃣ Lancer l'Application

#### Option A: Tout en même temps (Recommandé)

```bash
# Depuis la racine du projet
cd ..
npm run dev
```

L'application lance automatiquement :
- Frontend : http://localhost:3000
- Backend : http://localhost:5000

#### Option B: Séparément

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend  
cd client
npm run dev
```

## 🎉 Premier Test

1. Ouvrir le navigateur : **http://localhost:3000**
2. Créer un compte ou utiliser un compte démo :
   - Email: `student@ta3lmi.tn`
   - Password: `password123`

## 🔑 Comptes de Test Prédéfinis

Pour tester rapidement, créez ces comptes via l'interface d'inscription :

```
🎒 Élève
Email: student@ta3lmi.tn
Password: password123
Role: ELEVE
Classe: 3ème année secondaire

👨‍👩‍👧 Parent
Email: parent@ta3lmi.tn
Password: password123
Role: PARENT

👨‍🏫 Enseignant
Email: teacher@ta3lmi.tn
Password: password123
Role: ENSEIGNANT

👑 Admin
Email: admin@ta3lmi.tn
Password: password123
Role: ADMIN
```

## 🤖 Configurer l'Agent IA (Optionnel)

Pour activer l'agent IA éducatif :

1. Créer un compte OpenAI : https://platform.openai.com
2. Générer une API Key
3. Ajouter dans `server/.env`:
```env
OPENAI_API_KEY="sk-proj-xxxxxxxxxxxxxxxx"
```
4. Redémarrer le serveur

**Note**: Sans clé OpenAI, l'agent IA retournera un message d'erreur mais le reste de l'app fonctionnera.

## 📡 Services Optionnels (Pour Fonctionnalités Avancées)

### Cloudinary (Upload Vidéos/PDFs)

1. Créer un compte gratuit : https://cloudinary.com
2. Obtenir les credentials du dashboard
3. Ajouter dans `server/.env`:
```env
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="123456789012345"
CLOUDINARY_API_SECRET="your-secret"
```

### LiveKit (Sessions Live)

1. Créer un compte : https://livekit.io
2. Créer un projet
3. Obtenir les clés API
4. Ajouter dans `server/.env`:
```env
LIVEKIT_API_KEY="APIxxxxxxxxx"
LIVEKIT_API_SECRET="secretxxxxxxxxx"
LIVEKIT_URL="wss://your-project.livekit.cloud"
```

### Redis (Cache - Optionnel)

#### Option A: Redis Local

```bash
# macOS
brew install redis
redis-server

# Ubuntu
sudo apt-get install redis-server
sudo systemctl start redis
```

#### Option B: Upstash (Cloud gratuit)

1. Créer un compte : https://upstash.com
2. Créer une base Redis
3. Copier l'URL de connexion
4. Ajouter dans `server/.env`:
```env
REDIS_URL="redis://default:password@host.upstash.io:6379"
```

## 🛠️ Commandes Utiles

### Développement

```bash
# Lancer tout
npm run dev

# Lancer seulement le client
npm run dev:client

# Lancer seulement le serveur
npm run dev:server

# Lancer Prisma Studio (interface base de données)
cd server && npm run prisma:studio
```

### Tests

```bash
# Tests frontend
cd client
npm test

# Tests backend
cd server
npm test
```

### Production Build

```bash
# Build tout
npm run build

# Build frontend
npm run build:client

# Build backend
npm run build:server
```

## 🐛 Problèmes Fréquents

### Port déjà utilisé

```bash
# Changer le port dans server/.env
PORT=5001

# Ou tuer le processus
# macOS/Linux
lsof -ti:5000 | xargs kill

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Erreur de connexion Base de Données

```bash
# Vérifier que MySQL tourne
# macOS/Linux
ps aux | grep mysql

# Tester la connexion
mysql -u ta3lmi_user -p ta3lmi

# Recréer la base si nécessaire
DROP DATABASE IF EXISTS ta3lmi;
CREATE DATABASE ta3lmi;
```

### Erreur Prisma Client

```bash
cd server
rm -rf node_modules
npm install
npm run prisma:generate
```

### Module non trouvé

```bash
# Réinstaller toutes les dépendances
rm -rf node_modules package-lock.json
npm install
cd client && rm -rf node_modules package-lock.json && npm install
cd ../server && rm -rf node_modules package-lock.json && npm install
```

## 📚 Prochaines Étapes

1. ✅ **Explorer l'interface** - Tester toutes les pages
2. ✅ **Créer du contenu** - Ajouter cours, quizz (compte enseignant)
3. ✅ **Tester l'IA** - Discuter avec l'agent éducatif (compte élève)
4. ✅ **Configurer les services** - Cloudinary, LiveKit, Redis
5. ✅ **Lire la documentation** - README.md et DEPLOYMENT.md
6. ✅ **Déployer en production** - Suivre DEPLOYMENT.md

## 🎓 Ressources

- **Documentation Complète** : README.md
- **Guide Déploiement** : DEPLOYMENT.md
- **API Documentation** : openapi.yaml
- **Rapport Final** : RAPPORT_FINAL.md

## 💡 Conseils Pro

### Développement Rapide

```bash
# Utiliser Docker Compose pour tout lancer
docker-compose up

# Accéder aux logs
docker-compose logs -f

# Arrêter tout
docker-compose down
```

### Hot Reload

Les deux serveurs (frontend/backend) ont le hot reload activé. Modifiez le code et voyez les changements instantanément !

### Prisma Studio

Interface graphique pour voir/modifier la base de données :

```bash
cd server
npm run prisma:studio
# Ouvrir http://localhost:5555
```

## 📞 Besoin d'Aide ?

- **Documentation** : Lire README.md en détail
- **Issues** : Créer une issue sur GitHub
- **Email** : support@ta3lmi.tn

---

**Prêt à créer la meilleure plateforme éducative tunisienne ! 🇹🇳**

*Guide créé pour Ta3lmi - منصة التعليم التونسية*
