# Afrikenglish

Afrikenglish fait apprendre l'anglais en conversation avec un tuteur IA. L'application est pensée pour l'Afrique francophone. C'est une application web qu'on peut installer sur son téléphone (PWA).

On pratique avec **Ama**, une tutrice IA originaire d'Accra qui a grandi entre le Ghana et le Togo. Ama répond en anglais, corrige chaque faute et l'explique en français. Les mises en situation viennent de la vie de tous les jours en Afrique.

## Fonctionnalités

**Parler**
- **Discuter** : conversation libre à l'écrit avec Ama. Chaque faute est corrigée et expliquée en français.
- **Appel** : on parle à voix haute et Ama répond à l'oral, grâce au navigateur.
- **Personnages** : 6 personnages fictifs à travers l'Afrique (producteur à Lagos, entrepreneuse à Nairobi, coach à Kumasi, cheffe à Accra, grand-mère conteuse à Arusha, étudiante à Johannesburg).
- **Débats** : 6 sujets. Ama défend le point de vue opposé et donne un bilan de l'argumentation.
- **Mises en situation** : 8 scénarios (marché de Lagos, taxi à Accra, entretien dans une ONG, oral du BAC...).

**S'entraîner**
- **Mots** : du vocabulaire utile, avec un exemple et une phrase à écrire.
- **Phrases** : traduire des phrases du quotidien du français vers l'anglais.
- **Dialogues** : lire un court dialogue, puis répondre à des questions de compréhension.
- **Photo** : prendre ou choisir une photo, puis la décrire en anglais.

**Progresser**
- Premier lancement guidé : prénom, niveau, objectif quotidien.
- Objectif du jour, série de jours d'affilée, graphique de la semaine.
- « Mes erreurs à revoir » : les fautes corrigées sont gardées pour réviser.
- Les conversations sont conservées, même après avoir fermé l'application.
- Tout est enregistré sur le téléphone, sans compte ni base de données.

**Application**
- Installable sur Android et iPhone (PWA), thème clair et sombre.

## Technique

- [Next.js 15](https://nextjs.org) (App Router), React 19 et TypeScript.
- L'API Claude via le SDK officiel `@anthropic-ai/sdk` :
  - une sortie structurée (réponse, corrections, astuce, suggestions), validée avec Zod ;
  - le modèle Claude Haiku 5.5, rapide et peu coûteux (modifiable avec la variable `AFRIKENGLISH_MODEL`).
- La Web Speech API pour la voix, sans coût supplémentaire.
- Du CSS simple, conçu d'abord pour le mobile, en thème clair et sombre.

## Lancer en local

1. Installer les dépendances :

   ```bash
   npm install
   ```

2. Créer le fichier `.env.local` à partir de `.env.example`, puis y mettre ta clé API Anthropic (https://console.anthropic.com) :

   ```bash
   cp .env.example .env.local
   ```

3. Démarrer le serveur de développement :

   ```bash
   npm run dev
   ```

4. Ouvrir http://localhost:3000.

Le micro ne fonctionne qu'en HTTPS ou sur `localhost`. La reconnaissance vocale marche le mieux avec Chrome, sur Android ou sur ordinateur.

## Déployer (Vercel)

1. Importer le dépôt sur [vercel.com](https://vercel.com).
2. Ajouter la variable d'environnement `ANTHROPIC_API_KEY`.
3. Déployer. L'application s'installe ensuite depuis le navigateur (« Ajouter à l'écran d'accueil »).

## Organisation du code

```
app/
  page.tsx               Accueil (niveau + modes)
  chat/ call/            Modes discussion et appel
  personnages/ debats/   Personnages et débats
  mots/ phrases/ dialogues/ photo/   Exercices
  progres/ profil/       Progression et réglages
  roleplays/             Liste et pages des mises en situation
  api/tutor/route.ts     API : valide la requête et appelle le tuteur
components/
  Conversation.tsx       Écran de conversation (texte, micro, corrections)
lib/
  tutor.ts               Consignes d'Ama et appel à Claude (côté serveur)
  scenarios.ts           Mises en situation
  content.ts             Personnages et débats
  store.ts               Profil et progression (stockés sur l'appareil)
  speech.ts              Reconnaissance et synthèse vocales
public/
  manifest.webmanifest   Manifeste PWA
  sw.js                  Service worker
```

## Prochaines étapes

- Évaluation de la prononciation
- Paiement par mobile money (Orange Money, MTN MoMo, Wave) pour une offre Premium
- Limitation du nombre de requêtes par utilisateur
