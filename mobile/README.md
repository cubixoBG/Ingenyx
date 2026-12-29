# Ingenyx – appli mobile (Expo)

Flux de cartes à lire et de défis, façon TikTok, en boucle. Voir `../Documents/context.md` et les ADR.

## Lancer l'appli

```bash
cd mobile
npm install
npx expo start
```

Puis scanne le QR code avec l'appli **Expo Go** sur ton téléphone (même réseau Wi-Fi que ton PC). Si le réseau bloque, utilise `npx expo start --tunnel`.

## Vérifier

```bash
npm test            # tests (schéma des cartes, flux en boucle, thèmes)
npm run typecheck   # TypeScript
```

## Où sont les choses

| Dossier | Contenu |
|---|---|
| `src/cards/schema.ts` | format d'une carte (Zod) : `lecture`, ou un mini-jeu (`defi`, `tri`, `ordre`, `curseur`, `paires`) |
| `src/cards/starter.json` | cartes de départ, validées au chargement |
| `src/feed/loop.ts` | logique du flux en boucle |
| `src/feed/themes.ts`, `themePrefs.ts` | choix des thèmes du flux et sa mémorisation |
| `src/components/` | flux, page de carte, cartes à lire, défis, schémas, logo |
| `src/theme.ts` | couleurs de l'identité (ADR 0010) |

Ajouter une carte : l'écrire dans `starter.json` en respectant `schema.ts`, puis lancer `npm test`. Une carte invalide est écartée au chargement.
