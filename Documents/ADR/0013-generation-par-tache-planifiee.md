# 0013. Génération par une tâche planifiée Claude Code (abonnement) au lieu de l'API

- **Date** : 2026-12-08
- **Statut** : Acceptée (demandée par Morgan le 2026-12-08)
- **Remplace en partie** : [ADR 0008](0008-generation-de-contenu-sur-le-vps.md) (qui écrit les cartes et où tourne la génération ; l'hébergement sur le VPS reste)

## Contexte
L'ADR 0008 prévoyait un script sur le VPS qui appelle l'API Claude. L'API se paie à part de l'abonnement Claude (environ 2 à 3 $ par mois au volume visé). Morgan préfère n'avoir rien à payer en plus de son abonnement.

## Décision
- Chaque nuit à 3h (Europe/Paris), une **tâche planifiée Claude Code** (cloud, sur l'abonnement de Morgan) suit [`generator/CONSIGNES.md`](../../generator/CONSIGNES.md) : elle écrit les cartes, lance `generator/src/assembler.ts`, qui les valide (schéma Zod, sources de la liste blanche, preuve tirée de l'article pour la veille), puis pousse le lot sur la branche **`claude/lots`** (les tâches cloud ne poussent que sur des branches `claude/…`).
- **Volume : 6 cartes par thème et par nuit** (42 cartes), pour ménager le quota de l'abonnement.
- La veille lit les mêmes flux RSS (`generator/src/articles.ts`) ; si le réseau de la tâche cloud les bloque, le thème « nouvelles techno » reste vide ce jour-là.
- Le VPS publie la branche toutes les heures (`deploy/publier.sh`) sur `https://ingenyx.morgan-bonne.fr`. Plus de clé d'API sur le VPS.
- `index.json` indique pour chaque lot le nombre de cartes **manquantes** ; l'appli affiche un bandeau si le lot de la nuit manque ou est incomplet (quota dépassé, flux injoignables).

## Conséquences
- **Positives** : aucun coût en plus de l'abonnement ; la tâche suit des consignes versionnées dans le dépôt ; les lots ont un historique Git.
- **Négatives / risques** : la génération consomme le quota de l'abonnement, partagé avec l'usage normal de Claude ; si le quota est épuisé, le lot manque ou est incomplet (signalé dans l'appli) ; une tâche planifiée est moins prévisible qu'un script ; le volume est plus faible qu'avec l'API.

## Alternatives écartées
- API Claude payante (ADR 0008) : la plus fiable, mais payante en plus de l'abonnement.
- Autre fournisseur d'IA gratuit ou modèle local sur le VPS : limites de débit changeantes, ou trop lent et de moindre qualité sans carte graphique.
