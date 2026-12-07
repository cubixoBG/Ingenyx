# Contexte du projet : Ingenyx

> Dernière mise à jour : 2026-12-07 (logo, palette et format du flux ajoutés)
> Ce fichier est le point d'entrée du projet. Les décisions détaillées sont dans [`ADR/`](ADR/), les pistes non tranchées dans [`idées/`](idées/), le plan de développement dans [`roadmap.md`](roadmap.md), les sources autorisées dans [`sources.md`](sources.md).

## 1. En une phrase

Ingenyx est une appli mobile personnelle pour apprendre l'ingénierie (IA, robotique, informatique, électronique, physique) en swipant en boucle un flux de cartes courtes : des cartes à lire avec des schémas et des mini-jeux, à la manière de TikTok pour le format et de Brilliant pour l'apprentissage par la pratique, avec du contenu renouvelé automatiquement.

## 2. Pourquoi

- Je (Morgan) veux apprendre les bases de l'IA, des LLM et du machine learning, de la robotique, puis des notions plus poussées d'informatique, d'électronique et de physique.
- Les cours longs demandent du temps et de la motivation ; le scroll infini, lui, est facile mais n'apprend rien. Ingenyx veut garder la facilité du swipe et y mettre du vrai apprentissage.
- Brilliant est une bonne référence (on apprend en manipulant), mais l'appli est payante et organisée en cours fermés. Ingenyx doit être gratuit pour moi et sans fin.

## 3. Pour qui

- **Un seul utilisateur : moi.** Pas de comptes, pas d'inscription, pas de modération ni de dimension sociale (voir [ADR 0002](ADR/0002-usage-personnel-mono-utilisateur.md)).
- Niveau de départ : débutant motivé en IA/robotique/électronique, à l'aise en développement web (React, Symfony).
- Usage visé : sur téléphone, autant que je veux : pas de limite de session, le flux doit être presque infini.

## 4. Ce que fait l'appli (vision)

1. **Un flux façon TikTok, en boucle** : une carte plein écran à la fois, swipe vertical sans fin, onglets « Révisions » / « Pour toi » en haut, rail d'actions à droite (J'ai compris, Approfondir, Garder), légende en bas ([ADR 0011](ADR/0011-flux-tiktok-x-brilliant.md)).
2. **Deux familles de cartes mélangées**, à peu près une sur deux :
   - **À lire** : une notion en quelques lignes avec un **schéma** (diagramme, graphique, formule illustrée, analogie).
   - **Mini-jeu** façon Brilliant : on manipule (curseur, interrupteurs, tri, choix rapide) et on voit le résultat tout de suite.
   - Les **défis de révision** (QCM, vrai/faux) sont des mini-jeux renvoyés par la répétition espacée.
3. **Des thèmes et des niveaux choisis** ([ADR 0004](ADR/0004-themes-et-niveaux.md)) : je choisis mes thèmes (sept, dont l'aéronautique et les nouvelles techno) directement depuis le flux, et mon niveau, et la difficulté monte quand je valide les notions.
4. **Un mélange parcours / veille** : environ 80 % de fondamentaux ordonnés, environ 20 % de nouveautés récentes, tirés de sources fiables ([sources.md](sources.md)) ([ADR 0005](ADR/0005-contenu-fondamentaux-et-veille.md)).
5. **De la répétition espacée** : les notions ratées reviennent sous forme de défi quelques jours plus tard ([ADR 0006](ADR/0006-repetition-espacee.md)).
6. **Du contenu renouvelé tout seul** : un script génère de nouvelles cartes chaque nuit à partir de sources fiables ([ADR 0008](ADR/0008-generation-de-contenu-sur-le-vps.md)).

## 5. Thèmes de départ

| Thème | Exemples de progression |
|---|---|
| IA & machine learning | neurone artificiel → fonction de coût → descente de gradient → réseau de neurones → rétropropagation → transformers → LLM |
| Robotique | capteurs → actionneurs et moteurs → boucle ouverte / fermée → PID → cinématique → navigation |
| Électronique | tension, courant, résistance → loi d'Ohm → lois de Kirchhoff → condensateur → transistor → microcontrôleur |
| Physique | grandeurs et unités → mécanique (forces, énergie) → ondes et signaux → électromagnétisme |
| Informatique | binaire → algorithmes et complexité → structures de données → systèmes et réseaux |
| Aéronautique | les 4 forces en vol → portance → traînée → stabilité et commandes → moteurs → navigation |

Ces listes sont un point de départ : le programme détaillé sera généré puis relu (voir roadmap, phase 2).

## 6. Périmètre

**Dans le MVP**

- Appli Expo testée sur téléphone avec Expo Go, flux façon TikTok en boucle, cartes à lire et mini-jeux.
- Un premier lot de cartes (environ 50) écrites ou générées puis relues à la main, dont 4 ou 5 mini-jeux.
- Choix des thèmes et du niveau, progression et répétition espacée stockées sur le téléphone.

**Après le MVP**

- Génération automatique nocturne et veille.
- Plus de moteurs de mini-jeux et de schémas.
- Statistiques de progression.

**Hors périmètre** (sauf décision contraire dans un ADR)

- Comptes, multi-utilisateurs, social, classements.
- Publication sur les stores.
- Vidéos.

## 7. Architecture cible (résumé)

```
┌──────────────── Téléphone ────────────────┐      ┌────────────── VPS ──────────────┐
│ Appli Expo (React Native, TypeScript)     │      │ Lots de cartes en JSON          │
│  ├─ Flux de cartes + moteurs interactifs  │◄─────│ Lots de cartes en JSON          │
│  └─ stockage local : progression          │ HTTPS│ Script nocturne (cron) :        │
└───────────────────────────────────────────┘      │  sources → API Claude → JSON    │
                                                   │  validé par schéma              │
                                                   └─────────────────────────────────┘
```

Détails : [ADR 0012](ADR/0012-expo-react-native.md) (appli Expo, remplace 0007), [ADR 0008](ADR/0008-generation-de-contenu-sur-le-vps.md) (génération et hébergement), [ADR 0009](ADR/0009-moteurs-de-simulation-parametres.md) (moteurs de mini-jeux et de schémas).

## 7 bis. Identité visuelle

- Logo **Orbite** : deux orbites d'atome croisées en X autour d'un noyau violet ([ADR 0010](ADR/0010-identite-visuelle.md)).
- Thème sombre ; encre `#0E0F13`, carte `#161820`, lime `#D4FF3A`, violet `#A259FF`.
- Titres en Space Grotesk, texte en Inter.
- Maquette de référence : canvas « Ingenyx – Logos et maquette » (https://claude.ai/artifact/XaxgDxTE9BqgyzQqP59W2G) : logo, écran de premier lancement, flux en boucle avec 8 cartes (4 types de mini-jeux, 3 cartes à lire, 1 jeu de binaire).

## 8. Principes

- **Exactitude avant quantité.** Chaque carte générée cite sa source. Une carte douteuse est retirée, pas corrigée en silence.
- **Une carte = une notion.** Si une carte demande plus de 30 secondes, on la coupe en deux.
- **Lire puis faire.** Une carte à lire pose la notion avec un schéma, un mini-jeu la fait pratiquer. Jamais plus de deux cartes à lire d'affilée.
- **Simple d'abord.** Pas de backend applicatif tant que des fichiers JSON suffisent.
- **Coût maîtrisé.** Le contenu est généré par lots puis servi tel quel ; jamais d'appel à l'IA pendant que je swipe.

## 9. Contraintes

- Projet solo, en parallèle des cours (BUT MMI) : avancer par petites itérations livrables.
- Budget : gratuit hors coût de l'API Claude pour la génération et du VPS déjà existant.
- Stack maîtrisée : React côté front ; pas de Symfony nécessaire au départ (pas de backend applicatif).

## 10. État actuel

- Nom choisi : **Ingenyx** ([ADR 0001](ADR/0001-nom-ingenyx.md)).
- Logo et palette choisis : **Orbite**, lime et violet ([ADR 0010](ADR/0010-identite-visuelle.md)).
- Format du flux validé sur maquette : TikTok × Brilliant, en boucle ([ADR 0011](ADR/0011-flux-tiktok-x-brilliant.md)).
- Documentation de cadrage écrite (ce fichier, ADR 0001 à 0011, roadmap).
- Cadrage terminé, tous les ADR acceptés. Aucun code pour l'instant. Prochaine étape : la phase 1 de la [roadmap](roadmap.md).

## 11. Décisions de cadrage tranchées le 2026-12-07

- ADR 0005 à 0009 validés : tous les ADR sont « Acceptée » (0003 est remplacé par 0011).
- **Langue** : français, avec le terme anglais entre parenthèses.
- **Sources** : toutes les sources jugées fiables, listées dans [`sources.md`](sources.md).
- **Rythme** : aucune limite de session ni de cartes par jour ; un maximum de cartes pour un flux presque infini (stock tampon côté VPS, ADR 0008).
- **Typographies** : Space Grotesk et Inter conservées.
- Pas de suivi Trello pour ce projet.

Questions ouvertes : aucune pour l'instant.

## 12. Panel par défaut pour le skill `proposition-idees`

Pour ce projet, les personas sont :

- **L'apprenant** (Morgan, débutant motivé) : est-ce que c'est clair, motivant, et est-ce que j'ai envie de swiper la suite ?
- **Le développeur solo** : est-ce faisable vite, avec React et le VPS, sans usine à gaz ?
- **Le pédagogue** : est-ce qu'on retient vraiment quelque chose (répétition, pratique, progression) ?
- **L'ingénieur expert** : est-ce que c'est exact, sans simplification fausse ?

## 13. Glossaire

- **Carte** : unité de contenu affichée en plein écran, à lire ou mini-jeu.
- **Carte à lire** : notion expliquée en quelques lignes avec un schéma.
- **Mini-jeu** : carte où l'on manipule (curseur, interrupteurs, tri, QCM) avec un retour immédiat.
- **Notion** : concept élémentaire ; une ou plusieurs cartes par notion.
- **Parcours** : suite ordonnée de notions dans un thème.
- **Lot** : fichier JSON de cartes produit par une exécution du script de génération.
- **Moteur** : composant réutilisable (mini-jeu ou schéma) que les cartes paramètrent en JSON.
- **Révision** : carte défi reprogrammée par la répétition espacée.
