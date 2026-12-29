# 0016. Cartes plus variées : lectures qui racontent, quatre nouveaux mini-jeux

- **Date** : 2026-12-29
- **Statut** : Acceptée (demandée par Morgan le 2026-12-29)
- **Complète** : [0009](0009-moteurs-de-simulation-parametres.md), [0011](0011-flux-tiktok-x-brilliant.md)

## Contexte
Morgan ne voit presque que des équations et des QCM ABCD sans contexte. Mesuré sur le lot du 2026-12-29 : 18 formules sur 21 lectures, et 21 QCM sur 21 jeux. Causes : le schéma était obligatoire et n'existait qu'en « barres » ou « formule » ; le QCM était le seul jeu ; le lot rangeait 7 lectures puis 7 défis, donc un défi arrivait loin de sa lecture.

## Décision
- **Lectures** : texte plus long (250 caractères au moins pour les cours), `exemple` concret, schéma **facultatif**, deux nouveaux schémas : `etapes` et `comparaison`.
- **Mini-jeux**, moteurs génériques utilisables dans tous les thèmes : `tri` (deux catégories, ou vrai / faux), `ordre`, `curseur`, `paires`. Le QCM reste (`defi`).
- Le générateur **rejette**, par thème et par nuit, plus d'une formule, plus d'un QCM, et tout mini-jeu sans `contexte`.
- Dans un lot, un mini-jeu suit directement la lecture de la même notion.

## Conséquences
- **Positives** : plus de variété sans code généré ; tout est en JavaScript, donc livrable par EAS Update (ADR 0015).
- **Négatives / risques** : une appli pas à jour ignore les nouveaux types de cartes ; publier l'appli avant de changer les consignes de la nuit. Les anciens lots restent 7 jours dans l'appli.

## Alternatives écartées
- Circuit LED, neurone et bits (ADR 0009) : utiles, mais limités à un thème chacun ; à faire plus tard.
- Supprimer le QCM : il reste pratique pour les futures révisions (ADR 0006).
