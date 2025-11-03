# 🚀 Guide de Déploiement Ta3lmi

Ce guide détaille le déploiement complet de la plateforme Ta3lmi sur Vercel (frontend) et Railway.app (backend + LiveKit).

## 📋 Prérequis

### Comptes Nécessaires
- [x] **Vercel** - https://vercel.com (déploiement frontend)
- [x] **Railway.app** - https://railway.app (déploiement backend)
- [x] **PlanetScale** ou **Supabase** - Base de données MySQL
- [x] **Upstash** - https://upstash.com (Redis)
- [x] **Cloudinary** - https://cloudinary.com (stockage médias)
- [x] **OpenAI** - https://platform.openai.com (agent IA)
- [x] **LiveKit** - https://livekit.io (sessions live)
- [x] **GitHub** - Repository du code

## 🗄️ Configuration Base de Données (PlanetScale/Supabase)

### Option 1: PlanetScale

```bash
# 1. Créer un compte sur https://planetscale.com
# 2. Créer une nouvelle base de données "ta3lmi"
# 3. Obtenir l'URL de connexion
DATABASE_URL="mysql://user:pass@host.us-east-1.psdb.cloud/ta3lmi?sslaccept=strict"
```

### Option 2: Supabase

```bash
# 1. Créer un projet sur https://supabase.com
# 2. Activer PostgreSQL (ou utiliser MySQL compatible)
# 3. Obtenir la connection string
DATABASE_URL="postgresql://postgres:pass@host.supabase.co:5432/postgres"
```

## 🔴 Configuration Redis (Upstash)

```bash
# 1. Créer une base Redis sur https://upstash.com
# 2. Obtenir l'URL de connexion
REDIS_URL="redis://default:password@host.upstash.io:6379"
```

## ☁️ Configuration Cloudinary

```bash
# 1. Créer un compte sur https://cloudinary.com
# 2. Obtenir les credentials depuis le dashboard
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="123456789012345"
CLOUDINARY_API_SECRET="your-api-secret"
```

## 🤖 Configuration OpenAI

```bash
# 1. Créer une API key sur https://platform.openai.com
OPENAI_API_KEY="sk-proj-xxxxxxxxxxxxxxxxxxxxx"
OPENAI_MODEL="gpt-4-turbo-preview"
```

## 🎥 Configuration LiveKit

```bash
# 1. Créer un compte sur https://livekit.io
# 2. Créer un projet et obtenir les clés
LIVEKIT_API_KEY="APIxxxxxxxxxxxxxxx"
LIVEKIT_API_SECRET="secretxxxxxxxxxxxxxxxxxxxxxxxxxx"
LIVEKIT_URL="wss://your-project.livekit.cloud"
```

## 🚂 Déploiement Backend sur Railway.app

### Étape 1: Préparer le Repository

```bash
# Pousser le code sur GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/ta3lmi.git
git push -u origin main
```

### Étape 2: Créer le Projet Railway

1. Aller sur https://railway.app
2. Cliquer sur "New Project"
3. Sélectionner "Deploy from GitHub repo"
4. Choisir le repository `ta3lmi`
5. Sélectionner le dossier `server` comme root directory

### Étape 3: Configurer les Variables d'Environnement

Dans Railway Dashboard > Variables:

```env
DATABASE_URL=mysql://...
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long
JWT_EXPIRES_IN=7d
PORT=5000
NODE_ENV=production
REDIS_URL=redis://...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
OPENAI_API_KEY=sk-proj-...
OPENAI_MODEL=gpt-4-turbo-preview
LIVEKIT_API_KEY=...
LIVEKIT_API_SECRET=...
LIVEKIT_URL=wss://...
CORS_ORIGIN=https://ta3lmi.vercel.app
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Étape 4: Configurer le Build

Dans Railway > Settings:

- **Build Command**: `cd server && npm install && npx prisma generate && npm run build`
- **Start Command**: `cd server && npm start`
- **Root Directory**: `/server`

### Étape 5: Appliquer les Migrations Prisma

```bash
# Depuis votre machine locale
cd server
DATABASE_URL="your-production-database-url" npx prisma migrate deploy
```

### Étape 6: Tester le Déploiement

```bash
# L'URL Railway sera quelque chose comme:
# https://ta3lmi-production.up.railway.app

# Tester le health check
curl https://ta3lmi-production.up.railway.app/health
```

## ▲ Déploiement Frontend sur Vercel

### Étape 1: Préparer la Configuration

Créer `vercel.json` dans `/client`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/api/(.*)", "destination": "https://ta3lmi-production.up.railway.app/api/$1" }
  ]
}
```

### Étape 2: Déployer sur Vercel

1. Installer Vercel CLI:
```bash
npm install -g vercel
```

2. Déployer:
```bash
cd client
vercel --prod
```

OU via Dashboard Vercel:
1. Aller sur https://vercel.com
2. "Import Project" depuis GitHub
3. Sélectionner `ta3lmi` repository
4. Choisir `client` comme root directory
5. Configurer les variables d'environnement

### Étape 3: Variables d'Environnement Vercel

Dans Vercel Dashboard > Settings > Environment Variables:

```env
VITE_API_URL=https://ta3lmi-production.up.railway.app/api
VITE_LIVEKIT_URL=wss://your-project.livekit.cloud
VITE_GOOGLE_MAPS_API_KEY=your-google-maps-key
VITE_ENV=production
```

### Étape 4: Configuration du Build

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
- **Root Directory**: `client`

### Étape 5: Domaine Personnalisé (Optionnel)

1. Dans Vercel Dashboard > Settings > Domains
2. Ajouter `ta3lmi.tn` ou votre domaine
3. Configurer les DNS selon les instructions Vercel

## 🎥 Déploiement LiveKit sur Railway

### Option 1: Utiliser LiveKit Cloud (Recommandé)

Utiliser directement LiveKit Cloud - Aucun déploiement nécessaire.

### Option 2: Self-Host sur Railway

```yaml
# docker-compose.yml
version: '3.8'
services:
  livekit:
    image: livekit/livekit-server:latest
    ports:
      - "7880:7880"
      - "7881:7881"
    environment:
      - LIVEKIT_KEYS=${LIVEKIT_API_KEY}:${LIVEKIT_API_SECRET}
    volumes:
      - ./livekit.yaml:/livekit.yaml
    command: --config /livekit.yaml
```

Déployer sur Railway avec Docker.

## 🔒 Sécurité en Production

### 1. Variables Secrètes

```bash
# Générer un JWT_SECRET fort
openssl rand -base64 32

# Ne jamais commiter les fichiers .env
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore
```

### 2. CORS Configuration

Mettre à jour `CORS_ORIGIN` avec l'URL Vercel exacte:

```env
CORS_ORIGIN=https://ta3lmi.vercel.app
```

### 3. Rate Limiting

Ajuster selon la charge attendue:

```env
RATE_LIMIT_WINDOW_MS=900000  # 15 minutes
RATE_LIMIT_MAX_REQUESTS=100   # 100 requêtes max
```

### 4. HTTPS

Vercel et Railway activent automatiquement HTTPS.

## 📊 Monitoring & Logs

### Railway Logs

```bash
# Depuis le dashboard Railway
Settings > Logs

# Via CLI
railway logs
```

### Vercel Logs

```bash
# Dashboard Vercel > Deployment > Logs

# Via CLI
vercel logs
```

## 🔄 CI/CD avec GitHub Actions

Créer `.github/workflows/deploy.yml`:

```yaml
name: Deploy Ta3lmi

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: cd server && npm install
      - run: cd server && npm test
      # Railway déploie automatiquement

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: cd client && npm install
      - run: cd client && npm run build
      # Vercel déploie automatiquement
```

## ✅ Checklist Post-Déploiement

- [ ] Backend accessible via Railway URL
- [ ] Frontend accessible via Vercel URL
- [ ] Health check `/health` retourne OK
- [ ] Login/Register fonctionnels
- [ ] Agent IA répond correctement
- [ ] Upload de fichiers via Cloudinary fonctionne
- [ ] Sessions live LiveKit opérationnelles
- [ ] Toutes les pages accessibles
- [ ] Mode sombre/clair fonctionne
- [ ] Responsive sur mobile
- [ ] Tests automatisés passent
- [ ] Logs sans erreurs critiques

## 🐛 Dépannage

### Problème: Database Connection Failed

```bash
# Vérifier l'URL de connexion
echo $DATABASE_URL

# Tester la connexion Prisma
npx prisma db push
```

### Problème: CORS Errors

```bash
# Vérifier CORS_ORIGIN correspond à l'URL Vercel
# Exemple: https://ta3lmi.vercel.app (sans slash final)
```

### Problème: OpenAI API Errors

```bash
# Vérifier la clé API
# Vérifier les crédits OpenAI
# Vérifier le modèle disponible
```

### Problème: LiveKit Connection Failed

```bash
# Vérifier LIVEKIT_URL format wss://
# Vérifier les clés API/Secret
# Tester depuis le dashboard LiveKit
```

## 📞 Support

- **Documentation**: /docs
- **Issues**: GitHub Issues
- **Email**: support@ta3lmi.tn

---

**Ta3lmi** - Déployé avec ❤️ depuis la Tunisie 🇹🇳
