# 0014. Mises à jour de l'APK : version.json sur le VPS

- **Date** : 2026-12-08
- **Statut** : Acceptée (demandée par Morgan le 2026-12-08), complétée par 0015

## Contexte
L'appli sera distribuée en APK Android, téléchargé depuis la page d'accueil (https://ingenyx.morgan-bonne.fr). Les cartes arrivent déjà sans mise à jour (lots du VPS, ADR 0008 et 0013), mais le code de l'appli resterait figé : une nouvelle version (par exemple les mini-jeux, phase 4) doit pouvoir être proposée.

## Décision
- Le VPS sert `version.json` (fichier `site/version.json` du dépôt) : `version`, lien `apk`, `notes` facultatives.
- Au lancement, l'appli compare cette version à la sienne (`version` de `app.json`) et, si elle est plus récente, affiche un bandeau « Nouvelle version disponible » qui ouvre le lien de l'APK. L'APK s'installe par-dessus l'ancien.
- Une page « Mises à jour » (icône dans la barre du haut, avec une pastille quand une version attend) montre la version installée, cherche une mise à jour à chaque ouverture et propose « Télécharger et installer ». Le bandeau y mène.
- Le lien n'est accepté que s'il pointe vers `https://ingenyx.morgan-bonne.fr/`.
- Publier une version : monter `version` dans `mobile/app.json`, construire l'APK, le déposer sur le VPS, puis mettre la même version dans `site/version.json`.

## Conséquences
- **Positives** : aucun service extérieur, très peu de code ; marche avec la page d'accueil qui héberge l'APK.
- **Négatives / risques** : chaque mise à jour se télécharge et s'installe à la main ; Android demande d'autoriser l'installation depuis le navigateur.

## Alternatives écartées
- EAS Update (mises à jour du code par Internet, service d'Expo) : plus confortable, mais un service extérieur ; à reconsidérer si les réinstallations deviennent pénibles.
- `expo-updates` hébergé sur le VPS : tout reste chez soi, mais il faut héberger et signer les mises à jour.
