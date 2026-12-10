# Afrikenglish

Afrikenglish fait apprendre l'anglais en conversation avec un tuteur IA. L'application est pensée pour l'Afrique francophone. C'est une application web qu'on peut installer sur son téléphone (PWA).

On pratique avec **Ama**, une tutrice IA originaire d'Accra qui a grandi entre le Ghana et le Togo. Ama répond en anglais, corrige chaque faute et l'explique en français. Les mises en situation viennent de la vie de tous les jours en Afrique.

## Fonctionnalités

- **Discuter avec Ama** : conversation libre à l'écrit. Chaque faute est corrigée et expliquée en français.
- **Appeler Ama** : on parle à voix haute. La reconnaissance vocale et la lecture des réponses passent par le navigateur.
- **Mises en situation** : 8 scénarios, dont négocier au marché de Balogun à Lagos, prendre un taxi à Accra, un entretien d'embauche dans une ONG, un appel avec un client ghanéen, un poste-frontière, une pharmacie à Nairobi, l'oral d'anglais du BAC et un pitch de start-up à Kigali.
- **3 niveaux** : débutant (traduction française de chaque réplique), intermédiaire et avancé.
- **Suggestions de réponse** à toucher pour les réutiliser, et un bouton pour écouter chaque phrase.
- **Installable** sur Android et iPhone. Les écrans restent en cache pour fonctionner hors connexion.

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
  roleplays/             Liste et pages des mises en situation
  api/tutor/route.ts     API : valide la requête et appelle le tuteur
components/
  Conversation.tsx       Écran de conversation (texte, micro, corrections)
lib/
  tutor.ts               Consignes d'Ama et appel à Claude (côté serveur)
  scenarios.ts           Mises en situation
  speech.ts              Reconnaissance et synthèse vocales
public/
  manifest.webmanifest   Manifeste PWA
  sw.js                  Service worker
```

## Prochaines étapes

- Comptes utilisateurs, suivi de progression et historique
- Modes vocabulaire et phrases, débats
- Évaluation de la prononciation
- Paiement par mobile money (Orange Money, MTN MoMo, Wave) pour une offre Premium
- Limitation du nombre de requêtes par utilisateur
