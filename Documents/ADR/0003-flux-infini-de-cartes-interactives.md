# 0003. Flux infini de cartes, dont des cartes interactives

- **Date** : 2026-12-07
- **Statut** : Remplacée par [0011](0011-flux-tiktok-x-brilliant.md)
- **Source** : discussion de cadrage avec Claude (5 décembre 2026)

## Contexte
Le format TikTok (swipe vertical infini) rend la consommation facile, mais on n'en retient presque rien. Brilliant apprend efficacement en faisant manipuler, mais sous forme de cours fermés et payants. Ingenyx veut combiner les deux.

## Décision
- L'interface principale est un **flux vertical infini** : une carte plein écran, swipe vers le haut pour la suivante.
- Le flux mélange trois types de cartes : **concept** (une notion, ~15 s), **interactive** (mini-simulation à manipuler) et **défi** (QCM ou mini-problème corrigé).
- Actions sur une carte : passer (swipe), « je garde / j'ai compris », « approfondir » (carte suivante sur la même notion).

## Conséquences
- **Positives** : format addictif mis au service de l'apprentissage ; les cartes interactives et les défis forcent la pratique active.
- **Négatives / risques** : les cartes interactives coûtent bien plus cher à produire que du texte (voir ADR 0009) ; risque de « scroll passif » si le flux contient trop de cartes concept, d'où la nécessité d'intercaler régulièrement des défis.

## Alternatives écartées
- Cours structurés en chapitres façon Brilliant : moins adaptés à des sessions courtes sur téléphone.
- Flux de texte uniquement : simple à produire, mais apprentissage trop passif.
