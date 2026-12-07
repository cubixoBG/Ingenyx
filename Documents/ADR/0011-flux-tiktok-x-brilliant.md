# 0011. Flux TikTok × Brilliant : cartes à lire et mini-jeux, en boucle

- **Date** : 2026-12-07
- **Statut** : Acceptée
- **Source** : retours de Morgan sur la maquette « Ingenyx – Logos et maquette » (7 décembre 2026). Remplace l'ADR 0003.

## Contexte
La première maquette montrait des cartes séparées sur des écrans fixes. Morgan veut un vrai mélange de TikTok et de Brilliant : des cartes d'infos que l'on swipe en boucle, avec des mini-jeux comme sur Brilliant, mais pas uniquement : aussi des cartes à lire, avec des schémas.

## Décision
- **Interface façon TikTok** : une carte plein écran à la fois, swipe vertical avec arrêt sur chaque carte ; en haut, les onglets « Révisions » et « Pour toi » et la série de jours ; à droite, un rail d'actions (J'ai compris, Approfondir, Garder) ; en bas à gauche, la légende de la carte (thème, type, titre, source).
- **Flux en boucle, presque infini** : pas de limite de session ni de nombre de cartes par jour (choix de Morgan) ; le swipe ne s'arrête jamais. Quand les nouvelles cartes du jour sont épuisées, le flux continue avec les révisions et les cartes déjà vues, puis reprend les nouveautés dès qu'un lot arrive.
- **Deux grandes familles de cartes, mélangées** :
  - **À lire** : une notion expliquée en quelques lignes avec un **schéma** (diagramme, graphique, formule illustrée, analogie).
  - **Mini-jeu** (esprit Brilliant) : on manipule pour comprendre (curseur, interrupteurs, tri, choix rapide), avec un retour immédiat.
  - Les **défis de révision** (QCM, vrai/faux) sont des mini-jeux renvoyés par la répétition espacée (ADR 0006).
- **Rythme** : en principe, on alterne à peu près une carte à lire et un mini-jeu ; jamais plus de deux cartes à lire d'affilée.
- Chaque carte affiche sa source ou, pour un mini-jeu, l'hypothèse utilisée (ex. « LED rouge, chute de tension ≈ 2 V »).

## Conséquences
- **Positives** : le format addictif de TikTok sert l'apprentissage ; les cartes à lire posent la notion, les mini-jeux la font pratiquer ; le flux en boucle colle à l'usage « je swipe quand j'ai 5 minutes ».
- **Négatives / risques** : un flux sans fin peut devenir du scroll passif : les mini-jeux réguliers et la répétition espacée sont là pour l'éviter ; il faut assez de contenu pour que la boucle ne semble pas répétitive ; les schémas des cartes à lire doivent eux aussi être générés de façon fiable (voir ADR 0009).

## Alternatives écartées
- ADR 0003 (cartes concept, interactive et défi sur des écrans séparés) : remplacé par ce format plus proche de TikTok.
- Uniquement des mini-jeux : trop coûteux à produire et moins adapté aux notions théoriques.
