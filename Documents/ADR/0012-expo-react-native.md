# 0012. Appli en Expo (React Native) au lieu d'une PWA

- **Date** : 2026-12-07
- **Statut** : Acceptée
- **Source** : demande de Morgan au lancement du développement (7 décembre 2026). Remplace l'ADR 0007.

## Contexte
L'ADR 0007 prévoyait une PWA React + Vite. Au moment de lancer le développement, Morgan a demandé de partir sur **Expo**, pour avoir une vraie appli mobile : swipe natif plus fluide, accès aux fonctions du téléphone, et une appli installable comme les autres.

## Décision
- Appli **Expo (React Native) en TypeScript**, dans le dossier `mobile/` du projet. Version de départ : Expo SDK 58.
- Pendant le développement : test sur téléphone avec l'appli **Expo Go** (`npx expo start`, puis scan du QR code).
- Flux : `FlatList` verticale plein écran, aimantée carte par carte, en boucle (liste répétée 3 fois, on reste dans la copie du milieu).
- Schémas et logo : **react-native-svg**. Marges de sécurité : **react-native-safe-area-context**.
- Validation des cartes : **Zod** (inchangé). Tests : **Jest** avec le preset **jest-expo** (remplace Vitest).
- Stockage local de la progression (phase 3) : une solution Expo (par exemple expo-sqlite), à choisir à ce moment-là.
- Pas d'Expo Router pour l'instant : un seul écran. On l'ajoutera quand il y aura plusieurs écrans (premier lancement, progrès).

## Conséquences
- **Positives** : swipe natif fluide ; React déjà connu ; une seule base de code pour Android et iPhone ; installation possible comme une vraie appli.
- **Négatives / risques** : pour installer l'appli durablement sans Expo Go, il faut un build (EAS ou local) ; sur iPhone, une installation hors App Store demande un compte développeur Apple ; certaines bibliothèques natives ne marchent pas dans Expo Go et demandent un « development build ». Le mode hors ligne et l'export de la progression restent à faire, comme prévu en phase 3.

## Alternatives écartées
- PWA React + Vite (ADR 0007) : plus simple à déployer, mais swipe et intégration au téléphone moins bons.
