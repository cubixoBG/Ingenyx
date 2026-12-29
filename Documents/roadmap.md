# Roadmap : Ingenyx

> Dernière mise à jour : 2026-12-07 · Contexte : [context.md](context.md) · Décisions : [ADR/](ADR/)

Chaque phase se termine par quelque chose d'utilisable sur mon téléphone. On ne passe à la suivante que quand les critères de fin sont vérifiés.

## Phase 0 : cadrage ✅

- [x] Nom, vision, périmètre (context.md)
- [x] ADR 0001 à 0011
- [x] Logo (Orbite), palette et maquette du flux
- [x] ADR 0005 à 0009 validés
- [x] Langue, sources ([sources.md](sources.md)) et rythme tranchés

## Phase 1 : squelette de l'appli

Objectif : une appli Expo sur mon téléphone (via Expo Go) qui affiche un flux de vraies cartes de départ.

- [x] Projet Expo + TypeScript dans `mobile/` (ADR 0012)
- [ ] Initialiser le dépôt Git (`dev` + branche de travail, voir skill `workflow-git`)
- [x] Schéma de carte (TypeScript + Zod) : id, thème, notion, niveau, type, contenu, source (prérequis : phase 2)
- [x] Flux vertical plein écran, aimanté carte par carte (FlatList)
- [x] Interface façon TikTok : barre du haut, légende en bas, bouton « J'ai compris » (onglet Révisions et autres actions du rail : phase 3)
- [x] Cartes à lire (texte + schéma barres ou formule) et défis (QCM avec correction)
- [x] Flux en boucle (le swipe ne s'arrête jamais)
- [x] 12 cartes de départ en JSON, validées au chargement
- [x] Icône Orbite, nom et couleurs de l'appli
- [ ] Test sur ton téléphone avec Expo Go

**Critères de fin** : l'appli tourne sur mon téléphone dans Expo Go, je swipe 10 cartes de test sans saccade, un QCM affiche la bonne correction, les tests du schéma passent.

## Phase 2 : premier vrai contenu

Objectif : apprendre quelque chose de réel avec l'appli.

- [ ] Écrire le programme des parcours (liste ordonnée des notions et prérequis) pour IA & ML et électronique
- [ ] Produire environ 50 cartes (à lire avec schéma, et défis) (générées avec Claude, puis relues à la main)
- [x] Choix des thèmes depuis le flux, mémorisé sur le téléphone (7 thèmes, dont l'aéronautique et les nouvelles techno)
- [ ] Choix du niveau
- [ ] Composition du flux : parcours dans l'ordre, filtres de thème et de niveau

**Critères de fin** : 50 cartes relues, toutes avec une source ; le flux respecte les thèmes et le niveau choisis.

## Phase 3 : progression et répétition espacée

- [ ] Stockage local (solution Expo à choisir) : notions vues, réussites, états de révision
- [ ] Algorithme SM-2 et tests unitaires
- [x] Onglet « Réviser » avec les cartes déjà vues ([ADR 0017](ADR/0017-onglet-reviser.md))
- [ ] Insertion des révisions dues dans le flux (au plus une carte sur quatre)
- [ ] Montée de niveau d'une notion après réussite
- [ ] Export / import JSON de la progression

**Critères de fin** : une notion ratée revient le lendemain ; une notion réussie s'espace ; la progression survit à un redémarrage et à un export/import.

## Phase 4 : mini-jeux et schémas

- [ ] Format des mini-jeux et des schémas (référence à un moteur + paramètres JSON validés)
- [ ] Mini-jeux de la maquette : graphe + curseur, circuit LED, neurone, bits, tri rapide
- [ ] Moteurs de schéma : blocs et flèches, barres, formule illustrée, courbe
- [ ] Moteur « système asservi » (PID)
- [ ] Une vingtaine de cartes (moitié à lire, moitié mini-jeux) intégrées au flux

**Critères de fin** : chaque moteur fonctionne au doigt sur téléphone ; une carte aux paramètres invalides est refusée par la validation.

## Phase 5 : génération automatique

- [x] Validation des cartes générées (Zod, sources de la liste blanche, preuve pour la veille), dans `generator/`
- [x] Veille : lecture des flux RSS de [sources.md](sources.md) (vérifiés le 2026-12-07), thème « nouvelles techno »
- [x] Tâche planifiée Claude Code chaque nuit, 3 cartes par thème, sur l'abonnement ([ADR 0013](ADR/0013-generation-par-tache-planifiee.md))
- [x] Hébergement HTTPS des lots sur le VPS ; téléchargement des nouveaux lots à l'ouverture
- [x] Bandeau dans l'appli si le lot de la nuit manque ou est incomplet
- [ ] Cartes de veille reliées aux notions vues (prérequis : phase 3)
- [ ] Stock tampon calculé sur les cartes non vues (prérequis : phase 3)
- [x] APK Android (EAS Build) téléchargeable sur https://ingenyx.morgan-bonne.fr, mises à jour proposées dans l'appli ([ADR 0014](ADR/0014-mises-a-jour-de-l-apk.md))

**Critères de fin** : pendant une semaine, je ne tombe jamais à court de nouvelles cartes, sans intervention ; la génération tient dans le quota de l'abonnement.

## Plus tard (idées non planifiées)

- Moteurs supplémentaires (bras robot, petit réseau de neurones, ondes)
- Statistiques de progression
- Thèmes robotique, physique et informatique complets
- Niveau adaptatif automatique

