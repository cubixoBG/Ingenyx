# 0005. Contenu : fondamentaux d'abord, un peu de veille

- **Date** : 2026-12-07
- **Statut** : Acceptée (validée le 2026-12-07)
- **Source** : discussion de cadrage avec Claude (5 décembre 2026)

## Contexte
Le besoin premier est d'apprendre des bases solides. Un flux uniquement composé d'actualités serait stimulant mais incompréhensible sans ces bases. À l'inverse, un flux uniquement scolaire perdrait l'aspect « découverte des nouvelles technos » qui fait partie de l'idée.

## Décision
- Le flux contient environ **80 % de fondamentaux**, tirés de parcours ordonnés par thème (voir ADR 0004).
- Et environ **20 % de veille** : des nouveautés récentes réécrites à mon niveau et reliées aux notions déjà vues (« ce que tu as appris sur les transformers explique cette annonce »).
- Toute carte affiche sa **source** (lien ou référence), choisie dans la liste blanche [`sources.md`](../sources.md) : toutes les sources jugées fiables, pour les fondamentaux comme pour la veille.
- **Langue** : les cartes sont en français, avec le terme technique anglais entre parenthèses à sa première apparition (ex. « taux d'apprentissage (learning rate) »).
- Le format d'une carte est décrit par un **schéma JSON unique** (id, thème, notion, niveau, type, contenu, source, prérequis), utilisé aussi bien pour les cartes écrites à la main que pour les cartes générées.

## Conséquences
- **Positives** : apprentissage progressif ; la veille donne du sens aux bases ; le schéma commun permet de mélanger contenu manuel et généré.
- **Négatives / risques** : la veille demande de bonnes sources et un filtrage (trop technique ou trop marketing) ; la proportion 80/20 est un point de départ à ajuster à l'usage.

## Alternatives écartées
- Actualité seule : pas d'apprentissage de fond.
- Fondamentaux seuls : pas de renouvellement, moins motivant sur la durée.
