# 0017. Onglet « Réviser » pour les cartes vues, et 3 cartes par thème et par nuit

- **Date** : 2026-12-29
- **Statut** : Acceptée (demandée par Morgan le 2026-12-29)
- **Remplace en partie** : [0006](0006-repetition-espacee.md) (qui écartait une section de révision séparée), [0011](0011-flux-tiktok-x-brilliant.md) (boucle de « Pour toi »), [0013](0013-generation-par-tache-planifiee.md) (volume)

## Contexte
« Pour toi » repartait toujours de la même carte et mélangeait nouveautés et cartes déjà vues. Morgan veut moins de cartes, et les cartes vues à part.

## Décision
- Une carte est **vue** quand on passe à la suivante. Les ids vus sont gardés sur le téléphone.
- **« Pour toi »** ne montre que les cartes jamais vues et se termine par un écran de fin, sans boucle.
- **« Réviser »** montre les cartes vues, en boucle, en commençant par celles vues il y a le plus longtemps.
- L'appli garde les lots **30 jours** (au lieu de 7) pour pouvoir réviser ; elle n'en télécharge toujours que les 7 derniers.
- Le générateur écrit **3 cartes par thème et par nuit** (21 cartes).

## Conséquences
- **Positives** : on voit tout de suite ce qui est nouveau ; la génération consomme moins de quota.
- **Négatives / risques** : « Pour toi » peut être vide dans la journée ; la répétition espacée (SM-2, ADR 0006) reste à faire et s'appliquera à « Réviser ».

## Alternatives écartées
- Marquer comme vue seulement avec le bouton « J'ai compris » : les cartes simplement swipées resteraient dans « Pour toi ».
