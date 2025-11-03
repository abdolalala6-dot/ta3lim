# 🎓 Ta3lmi - منصة التعليم التونسية

**Ta3lmi** - أوّل منصّة تعليميّة تونسيّة منذ 2013

Plateforme éducative tunisienne complète avec agent IA intégré, sessions live, gamification et bien plus.

## ✨ Fonctionnalités Principales

### 🌟 Caractéristiques Générales
- ✅ **18 pages complètes** avec design tunisien moderne (bleu/blanc/rouge)
- ✅ **Agent IA éducatif** intégré (ChatGPT/OpenAI) - chatbot flottant
- ✅ **Sessions live interactives** avec LiveKit (HD, chat, partage écran)
- ✅ **Gamification** complète (badges, points, progression)
- ✅ **Support RTL** complet (arabe/français)
- ✅ **Mode sombre/clair** avec transitions fluides
- ✅ **Responsive** mobile-first design
- ✅ **Animations** avec Framer Motion et Lottie
- ✅ **Upload** sécurisé via Cloudinary (vidéos, PDF, magazines)

### 👥 Rôles Utilisateurs

#### 1. 🎒 Élève (ELEVE)
- Dashboard gamifié avec progression
- Accès aux cours (vidéos, PDF, magazines)
- Quizz interactifs avec correction automatique
- Forum de discussion par cours
- Sessions live et replay
- **Agent IA personnel** : assistance 24/7, corrections exercices, explications
- Système de badges et points
- Historique de progression

#### 2. 👨‍👩‍👧 Parent (PARENT)
- Dashboard de suivi multi-enfants
- Graphiques de progression (Chart.js)
- Rapports détaillés par matière
- Notifications importantes
- Gestion abonnements
- Historique de connexions

#### 3. 👨‍🏫 Enseignant (ENSEIGNANT)
- Upload de cours (vidéos, PDF, magazines)
- Création de quizz personnalisés
- Programmation de sessions live
- Statistiques de visionnage
- Gestion du forum
- Bibliothèque de ressources

#### 4. 👑 Administrateur (ADMIN)
- Dashboard global avec statistiques temps réel
- CRUD complet (utilisateurs, cours, quizz)
- Gestion des abonnements
- Modération du forum
- Logs et analytics
- Configuration de la plateforme

### 📚 Contenu Éducatif

#### Statistiques Impressionnantes
- 📹 **50,000+** vidéos éducatives
- 🎥 **450+** sessions live/mois
- 👨‍🏫 **280+** professeurs
- 🎓 **300,000+** élèves
- 📖 **50,000+** leçons
- 👥 **150+** staff
- 🏆 **Label Startup Act**

#### Niveaux
- 🎯 Primaire
- 🎯 Collège
- 🎯 Lycée

#### Matières
Mathématiques, Physique, Chimie, SVT, Français, Arabe, Anglais, Histoire, Géographie, Informatique, Philosophie, etc.

## 🏗️ Architecture Technique

### Frontend (Client)
```
📦 React 18.2 + Vite 5
├── 🎨 Tailwind CSS 3.4 (avec RTL complet)
├── 🎭 Framer Motion (animations)
├── 🎯 Redux Toolkit (state management)
├── 🛣️ React Router 6 (routing)
├── 📊 Chart.js + react-chartjs-2 (graphiques)
├── 🎥 LiveKit Components React (sessions live)
├── 🎨 Headless UI + Heroicons (UI components)
├── 🔥 React Hot Toast (notifications)
├── 🎊 React Confetti (gamification)
└── 🧪 Vitest (testing)
```

### Backend (Server)
```
📦 Node.js + Express.js
├── 🗄️ Prisma ORM + MySQL (PlanetScale/Supabase)
├── 🔐 JWT + bcrypt (authentification)
├── ☁️ Cloudinary (upload média)
├── 🎭 Redis (Upstash) - cache & sessions
├── 🤖 OpenAI API (agent IA)
├── 🎥 LiveKit Server SDK (sessions live)
├── 📝 Winston (logging)
├── 🔒 Helmet + CORS (sécurité)
├── ⏱️ express-rate-limit (protection)
└── 📅 node-cron (tâches planifiées)
```

### Base de Données (Prisma Schema)

#### Tables Principales
1. **users** - Utilisateurs (élèves, parents, enseignants, admins)
2. **courses** - Cours (vidéos, PDF, magazines)
3. **quizzes** - Quizz avec questions/réponses
4. **subscriptions** - Abonnements (gratuit, mensuel, annuel, institutionnel)
5. **progress** - Progression des élèves
6. **forum_posts** - Forum de discussion
7. **live_sessions** - Sessions live avec LiveKit
8. **stats** - Statistiques globales
9. **chat_history** - Historique conversations IA

## 🚀 Installation Rapide

### Prérequis
- Node.js 18+ et npm
- MySQL 8+ (ou compte PlanetScale/Supabase)
- Comptes : Cloudinary, OpenAI, LiveKit, Upstash (Redis)

### 1. Installation des dépendances

```bash
# Racine du projet
npm install

# Client (Frontend)
cd client
npm install

# Server (Backend)
cd ../server
npm install
```

### 2. Configuration des variables d'environnement

#### Server (.env)
```bash
cd server
cp .env.example .env
# Éditer .env avec vos clés API
```

#### Client (.env)
```bash
cd client
cp .env.example .env
# Éditer .env avec vos URLs
```

### 3. Configuration de la base de données

```bash
cd server

# Générer le client Prisma
npm run prisma:generate

# Créer les tables (migration)
npm run prisma:migrate

# (Optionnel) Interface Prisma Studio
npm run prisma:studio
```

### 4. Lancement en développement

#### Option 1 : Tout en même temps
```bash
# Depuis la racine
npm run dev
```

#### Option 2 : Séparément
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

### 5. Accès à l'application

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:5000
- **Prisma Studio** : http://localhost:5555

## 📖 Pages Disponibles

### Pages Publiques
1. **/** - Accueil (Hero, Stats, CTA)
2. **/about** - À propos (Chiffres, Mission)
3. **/features** - Fonctionnalités
4. **/beneficiaries** - Bénéficiaires
5. **/content** - Extraits contenus
6. **/testimonials** - Témoignages
7. **/faq** - Questions fréquentes
8. **/locations** - Nos bureaux (10 villes tunisiennes)
9. **/subscriptions** - Offres d'abonnement
10. **/courses** - Catalogue de cours
11. **/login** - Connexion
12. **/register** - Inscription

### Pages Protégées
13. **/courses/:id** - Détail d'un cours
14. **/live/:id** - Session live
15. **/dashboard/eleve** - Dashboard Élève
16. **/dashboard/parent** - Dashboard Parent
17. **/dashboard/enseignant** - Dashboard Enseignant
18. **/dashboard/admin** - Dashboard Administrateur

## 🤖 Agent IA Éducatif

### Fonctionnalités de l'IA
- ✅ **Assistant personnel 24/7** pour les élèves
- ✅ **Réponses contextualisées** selon le cours consulté
- ✅ **Correction d'exercices** avec explications détaillées
- ✅ **Génération de quizz** personnalisés
- ✅ **Explications de concepts** complexes
- ✅ **Multilingue** : arabe et français
- ✅ **Historique** de conversations sauvegardé
- ✅ **Mode vocal** (prévu phase 2)

### Utilisation
Le chatbot IA apparaît en bas à droite pour les élèves connectés. Il peut :
- Répondre aux questions sur les cours
- Expliquer des concepts difficiles
- Corriger des exercices
- Proposer des quizz adaptés au niveau
- Suivre la progression de l'élève

## 📡 API Endpoints

### Authentification
```
POST   /api/auth/register      - Inscription
POST   /api/auth/login         - Connexion
GET    /api/auth/me            - Profil utilisateur
POST   /api/auth/logout        - Déconnexion
```

### Cours
```
GET    /api/courses            - Liste des cours (filtres: niveau, matière)
GET    /api/courses/:id        - Détail d'un cours
POST   /api/courses/:id/view   - Incrémenter vues
POST   /api/courses            - Créer un cours (enseignant)
PUT    /api/courses/:id        - Modifier un cours
DELETE /api/courses/:id        - Supprimer un cours
```

### Agent IA
```
POST   /api/ai/chat            - Envoyer un message à l'IA
GET    /api/ai/history         - Historique de conversations
DELETE /api/ai/history         - Effacer l'historique
```

### Sessions Live
```
GET    /api/live               - Liste des sessions
GET    /api/live/:id           - Détail d'une session
POST   /api/live/:id/join      - Rejoindre une session
POST   /api/live               - Créer une session (enseignant)
```

### Dashboard
```
GET    /api/dashboard/eleve         - Données dashboard élève
GET    /api/dashboard/parent        - Données dashboard parent
GET    /api/dashboard/enseignant    - Données dashboard enseignant
GET    /api/dashboard/admin         - Données dashboard admin
GET    /api/dashboard/progress      - Progression de l'utilisateur
```

### Quizz
```
GET    /api/quizzes/:id        - Récupérer un quizz
POST   /api/quizzes/:id/submit - Soumettre réponses
```

### Forum
```
GET    /api/forum/course/:id   - Messages d'un cours
POST   /api/forum              - Créer un message
POST   /api/forum/:id/reply    - Répondre à un message
POST   /api/forum/:id/like     - Liker un message
```

## 🎨 Design System

### Couleurs Tunisiennes
```css
/* Couleurs principales */
--tunisia-blue: #0055A4    /* Bleu du drapeau */
--tunisia-red: #E4003B     /* Rouge du drapeau */
--tunisia-white: #FFFFFF   /* Blanc */

/* Palette étendue */
primary-50 à primary-900   /* Nuances de bleu */
secondary-50 à secondary-900 /* Nuances de rouge */
```

### Typographie
- **Police principale** : Cairo (Google Fonts)
- **Police arabe** : Tajawal, Cairo
- **Police française** : Inter
- **Weights** : 300, 400, 600, 700, 900

### Composants UI
- Boutons avec gradients Tunisia
- Cards avec hover effects
- Modals avec Headless UI
- Formulaires avec validation
- Toasts avec React Hot Toast
- Animations Framer Motion
- Icons Heroicons

## 🔐 Sécurité

### Mesures Implémentées
- ✅ **Mots de passe** : Hachage bcrypt (10 rounds)
- ✅ **JWT** : Tokens sécurisés avec expiration
- ✅ **CORS** : Configuration stricte
- ✅ **Helmet** : Headers de sécurité HTTP
- ✅ **Rate Limiting** : Protection contre spam/DDoS
- ✅ **XSS Protection** : DOMPurify côté client
- ✅ **SQL Injection** : Prisma ORM (parameterized queries)
- ✅ **Validation** : Validator.js pour inputs
- ✅ **HTTPS** : Obligatoire en production

## 🧪 Tests

```bash
# Tests frontend
cd client
npm test              # Run once
npm run test:watch    # Watch mode

# Tests backend
cd server
npm test
```

**Couverture cible** : >85%

## 📦 Build & Déploiement

### Build Production

```bash
# Build complet
npm run build

# Build frontend uniquement
cd client && npm run build

# Build backend uniquement
cd server && npm run build
```

### Déploiement

#### Frontend (Vercel)
```bash
cd client
vercel --prod
```

#### Backend (Railway.app)
```bash
cd server
# Push to GitHub
# Connect Railway to GitHub repo
# Configure environment variables
# Deploy automatically
```

#### LiveKit (Railway.app via Docker)
```yaml
# docker-compose.yml fourni
# Deploy sur Railway avec Docker
```

### Variables d'environnement Production

Configurer dans Vercel/Railway :
- DATABASE_URL (PlanetScale/Supabase)
- JWT_SECRET (générer une clé forte)
- REDIS_URL (Upstash)
- CLOUDINARY_* (clés API)
- OPENAI_API_KEY
- LIVEKIT_* (clés API)
- CORS_ORIGIN (URL frontend)

## 📊 Performance

### Optimisations
- ✅ **Code splitting** automatique (Vite)
- ✅ **Lazy loading** des pages
- ✅ **Image optimization** (Cloudinary)
- ✅ **Caching** (Redis pour API)
- ✅ **Compression** (gzip/brotli)
- ✅ **CDN** (Vercel Edge Network)
- ✅ **Minification** automatique

### Métriques Cibles
- **FCP** (First Contentful Paint) : <1.5s
- **LCP** (Largest Contentful Paint) : <2.5s
- **TTI** (Time to Interactive) : <3.0s
- **Lighthouse Score** : >90/100

## ♿ Accessibilité

- ✅ **WCAG 2.1** niveau AA
- ✅ **ARIA** labels et roles
- ✅ **Contraste** conforme (min 4.5:1)
- ✅ **Navigation clavier** complète
- ✅ **Screen readers** compatibles
- ✅ **Focus visible** sur tous éléments interactifs

## 🌍 Internationalisation

### Langues Supportées
- 🇹🇳 **Arabe** (par défaut, RTL)
- 🇫🇷 **Français** (LTR)

### Changement de langue
Bouton dans le header permet de basculer entre arabe et français.

## 📱 Responsive Design

### Breakpoints
- **Mobile** : < 640px
- **Tablet** : 640px - 1024px
- **Desktop** : > 1024px
- **Large** : > 1280px

## 🎯 Gamification

### Système de Points
- Connexion quotidienne : +10 points
- Vidéo complète : +50 points
- Quizz réussi (>80%) : +100 points
- Forum participation : +25 points
- Session live : +75 points

### Badges
1. 🏅 **Débutant** - Première connexion
2. 🥇 **Assidu** - 7 jours consécutifs
3. 🧠 **Cerveau** - 10 quizz réussis
4. 🎓 **Érudit** - 50 cours complétés
5. 💬 **Communicateur** - 20 posts forum
6. 🌟 **Superstar** - 1000+ points
7. 👑 **Légende** - 10,000+ points

## 📍 Localisation (10 Bureaux)

1. **Tunis** - Avenue Habib Bourguiba
2. **Sfax** - Centre-ville
3. **Sousse** - Port El Kantaoui
4. **Nabeul** - Centre
5. **Bizerte** - Corniche
6. **Gabès** - Avenue Farhat Hached
7. **Kairouan** - Médina
8. **Monastir** - Marina
9. **Béja** - Centre
10. **Ariana** - Centre Commercial

## 💳 Abonnements

### Plans Tarifaires
1. **Gratuit** - Accès limité (10 vidéos/mois)
2. **Mensuel** - 29 TND/mois - Accès complet
3. **Annuel** - 299 TND/an (2 mois offerts)
4. **Institutionnel** - Sur devis - Pour écoles/institutions

### Réductions
- 👨‍👩‍👧 **Parent** : -20% dès le 2ème enfant
- 🏫 **École** : -30% à partir de 50 élèves
- 🎓 **Groupe** : -15% à partir de 5 inscriptions

## 🛠️ Technologies Utilisées

### Frontend Stack
- React 18.2
- Vite 5
- Tailwind CSS 3.4
- Redux Toolkit
- React Router 6
- Framer Motion
- Chart.js
- LiveKit Components
- Headless UI
- Heroicons
- Lottie React
- React Confetti
- DOMPurify
- Axios

### Backend Stack
- Node.js 18+
- Express.js 4
- Prisma ORM 5
- MySQL 8
- Redis (Upstash)
- JWT
- bcryptjs
- Cloudinary SDK
- OpenAI API
- LiveKit Server SDK
- Winston Logger
- Helmet
- CORS
- express-rate-limit
- multer
- validator
- node-cron

### DevOps & Outils
- Git & GitHub
- Vercel (Frontend hosting)
- Railway.app (Backend & LiveKit)
- PlanetScale / Supabase (MySQL)
- Upstash (Redis)
- Cloudinary (CDN)
- GitHub Actions (CI/CD)
- ESLint
- Prettier
- Vitest

## 📚 Documentation

### Structure du Projet
```
ta3lmi/
├── client/                 # Frontend React
│   ├── public/            # Assets statiques
│   ├── src/
│   │   ├── components/    # Composants React
│   │   │   ├── layout/   # Header, Footer, Layout
│   │   │   ├── common/   # Composants réutilisables
│   │   │   ├── auth/     # Authentification
│   │   │   ├── ai/       # Agent IA
│   │   │   └── dashboard/# Dashboards
│   │   ├── pages/        # Pages de l'app
│   │   ├── store/        # Redux store & slices
│   │   ├── services/     # API services
│   │   ├── hooks/        # Custom hooks
│   │   ├── utils/        # Utilitaires
│   │   ├── App.jsx       # App principale
│   │   ├── main.jsx      # Point d'entrée
│   │   └── index.css     # Styles globaux
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                # Backend Node.js
│   ├── prisma/           # Schéma Prisma
│   │   └── schema.prisma
│   ├── src/
│   │   ├── controllers/  # Contrôleurs API
│   │   ├── routes/       # Routes Express
│   │   ├── middleware/   # Middlewares
│   │   ├── services/     # Business logic
│   │   ├── utils/        # Utilitaires
│   │   ├── config/       # Configuration
│   │   └── server.js     # Point d'entrée
│   ├── package.json
│   └── .env.example
│
├── package.json          # Root package.json
├── README.md            # Cette documentation
├── DEPLOYMENT.md        # Guide déploiement
└── openapi.yaml         # Documentation API
```

## 🤝 Contribution

Ce projet est développé pour **Ta3lmi**. Pour contribuer :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit (`git commit -m 'Add AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Copyright © 2024 Ta3lmi. Tous droits réservés.

## 👥 Équipe

- **Développement** : Équipe Ta3lmi
- **Design** : Studio Ta3lmi
- **IA** : Propulsé par OpenAI

## 📞 Support

- **Email** : support@ta3lmi.tn
- **Téléphone** : +216 XX XXX XXX
- **Site web** : https://ta3lmi.tn
- **Facebook** : @Ta3lmiTunisie
- **Twitter** : @Ta3lmi_TN

## 🎉 Remerciements

- Startup Act Tunisia 🇹🇳
- Tous nos enseignants partenaires
- Notre communauté de 300,000+ élèves
- Les familles qui nous font confiance

---

**Ta3lmi** - أوّل منصّة تعليميّة تونسيّة منذ 2013 🇹🇳

Fait avec ❤️ en Tunisie
