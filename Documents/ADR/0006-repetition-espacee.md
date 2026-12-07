# 0006. Répétition espacée intégrée au flux

- **Date** : 2026-12-07
- **Statut** : Acceptée (validée le 2026-12-07)
- **Source** : discussion de cadrage avec Claude (5 décembre 2026)

## Contexte
Swiper fait défiler beaucoup d'informations, mais sans révision on oublie vite. La répétition espacée (principe d'Anki) fait revenir une notion juste avant qu'on l'oublie, et c'est l'une des méthodes de mémorisation les mieux établies.

## Décision
- Chaque notion vue a un **état de révision** stocké sur le téléphone (date de prochaine révision, intervalle, facilité).
- Quand une révision est due, le flux insère une **carte défi** sur cette notion. Réussite : l'intervalle s'allonge. Échec : la notion revient vite, et le flux peut reproposer une carte concept.
- Algorithme : commencer par une version simple de type **SM-2** (quelques dizaines de lignes, facile à tester). Passer à **FSRS** (algorithme plus récent, avec des bibliothèques TypeScript open source) seulement si SM-2 ne suffit pas.
- Les révisions dues passent avant les nouvelles cartes, sans dépasser environ une carte sur quatre pour garder le flux varié.

## Conséquences
- **Positives** : mémorisation réelle ; le flux « infini » devient un parcours qui s'adapte à ce que je retiens.
- **Négatives / risques** : il faut assez de cartes défi par notion pour ne pas reposer toujours la même question ; la logique de composition du flux devient le cœur de l'appli et doit être testée unitairement.

## Alternatives écartées
- Pas de révision : apprentissage peu durable.
- Section « révisions » séparée façon Anki : casse le principe du flux unique.
