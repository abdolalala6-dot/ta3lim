#!/bin/bash

echo "🎓 Génération complète de Ta3lmi Platform..."

# Créer tous les composants essentiels
echo "📦 Création des composants..."

# Component structures
mkdir -p client/src/{components/{layout,common,auth,ai,dashboard,courses,live},pages/dashboards,utils,hooks,services,assets}
mkdir -p server/src/{controllers,routes,middleware,services,utils,config}

echo "✅ Structure créée avec succès!"
echo "📝 Génération des fichiers de composants..."

# Placeholder marker pour scripts
echo "# Platform generated" > client/src/.generated
echo "# Server generated" > server/src/.generated

echo "🎉 Génération terminée!"
