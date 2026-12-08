# 0015. Mises à jour du code à distance : EAS Update

- **Date** : 2026-12-08
- **Statut** : Acceptée (demandée par Morgan le 2026-12-08)
- **Complète** : 0014

## Contexte
Avec l'ADR 0014, chaque changement de code (même un simple décor) demande un nouvel APK, téléchargé et installé à la main. Morgan veut que les changements arrivent à distance, sans réinstaller.

## Décision
- L'appli embarque `expo-updates` (EAS Update, service d'Expo), canal `apk`. Au lancement, elle télécharge la dernière mise à jour du code ; elle s'applique au lancement suivant.
- `runtimeVersion` suit la version de l'appli (`policy: appVersion`) : une mise à jour n'atteint que les APK de la même version.
- Publier un changement de code (JS, styles, images) : `npx eas-cli update --channel apk -m "…"`, **sans** monter la version.
- Un changement natif (nouvelle bibliothèque native, permission, réglage Android) demande toujours un APK : monter `version` dans `app.json` et suivre l'ADR 0014 (APK sur le VPS, `version.json`).

## Conséquences
- **Positives** : plus de réinstallation pour les changements courants.
- **Négatives / risques** : dépend du service d'Expo (offre gratuite) ; oublier de ne pas monter la version empêche la mise à jour d'arriver.

## Alternatives écartées
- `expo-updates` hébergé sur le VPS : tout reste chez soi, mais il faut héberger et signer les mises à jour.
