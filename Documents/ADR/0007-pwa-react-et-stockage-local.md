# 0007. Front : PWA React (Vite + TypeScript) et stockage local

- **Date** : 2026-12-07
- **Statut** : Remplacée par [0012](0012-expo-react-native.md)
- **Source** : discussion de cadrage avec Claude (5 décembre 2026)

## Contexte
L'appli est personnelle (ADR 0002) et n'a pas besoin des stores. React est déjà maîtrisé. Il faut une appli installable sur téléphone, fluide pour le swipe, et qui fonctionne même avec une connexion faible.

## Décision
- **PWA** (Progressive Web App) installable depuis le navigateur du téléphone, sans passer par les stores.
- **React + Vite + TypeScript**.
- Swipe vertical : défilement natif avec **CSS scroll-snap** pour commencer (simple et fluide) ; une bibliothèque de gestes seulement si nécessaire.
- Stockage local : **IndexedDB** via une petite bibliothèque (par exemple Dexie) pour la progression, les révisions et le cache des cartes. Export/import JSON de la progression dans les réglages.
- **Service worker** (plugin PWA de Vite) pour le mode hors ligne : les derniers lots de cartes restent disponibles sans réseau.
- Tests : **Vitest** pour la logique (composition du flux, répétition espacée, validation des cartes).

## Conséquences
- **Positives** : stack connue, aucun store à gérer, déploiement en copiant des fichiers statiques, utilisable hors ligne.
- **Négatives / risques** : sur iPhone, les PWA ont quelques limites (notifications et stockage plus restreints, stockage pouvant être purgé si l'appli n'est pas utilisée longtemps), d'où l'export/import JSON ; certaines animations sont moins fluides qu'en natif.

## Alternatives écartées
- React Native / Expo : plus proche du natif, mais plus lourd (build, stores ou sideloading) pour un usage personnel.
- Next.js : rendu serveur inutile pour une appli 100 % client.
