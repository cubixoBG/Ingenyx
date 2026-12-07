# 0008. Génération de contenu nocturne sur le VPS et hébergement

- **Date** : 2026-12-07
- **Statut** : Acceptée (validée le 2026-12-07)
- **Source** : discussion de cadrage avec Claude (5 décembre 2026)

## Contexte
Le flux doit se renouveler tout seul. Générer les cartes à la demande pendant que je swipe coûterait cher et serait lent ; les générer par lots, puis les servir comme fichiers, coûte peu. Un VPS personnel existe déjà.

## Décision
- Un **script Node.js (TypeScript)** tourne chaque nuit sur le VPS via **cron**.
- Étapes du script :
  1. Lire ma progression exportée (facultatif au début) et le programme des parcours.
  2. Pour la veille : récupérer quelques éléments récents depuis une liste de sources fixe (flux RSS, arXiv…).
  3. Appeler l'**API Claude** pour produire des cartes au format du schéma JSON (ADR 0005), avec un modèle léger pour le volume.
  4. **Valider** chaque carte contre le schéma (par exemple avec Zod) ; rejeter les cartes invalides ou sans source.
  5. Écrire un **lot daté** (`lots/AAAA-MM-JJ.json`) et mettre à jour un index des lots.
- **Volume : un flux presque infini.** Pas de limite de cartes par jour ni de durée de session. Le script maintient un **stock tampon** de cartes non vues (objectif de départ : quelques centaines) et génère un nouveau lot dès que le stock baisse. Si malgré tout le stock est vide, le flux continue avec les révisions et les cartes déjà vues (ADR 0011).
- Les sources de la veille et des fondamentaux viennent uniquement de [`sources.md`](../sources.md).
- Les lots sont servis en **HTTPS** par le serveur web du VPS. L'appli télécharge les nouveaux lots à l'ouverture.
- La clé d'API reste dans une variable d'environnement du VPS, jamais dans le dépôt ni dans l'appli.
- Au début, les lots générés passent par une **relecture manuelle** (option `--brouillon`) avant publication.

## Conséquences
- **Positives** : coût maîtrisé et prévisible ; pas de backend applicatif ; le contenu fonctionne hors ligne une fois téléchargé.
- **Négatives / risques** : un LLM peut se tromper : la source obligatoire et la relecture limitent ce risque, sans l'éliminer ; il faut surveiller le cron (log et alerte simple en cas d'échec) ; le coût réel de l'API est à mesurer sur les premiers lots, d'autant plus que le volume visé est élevé (prévoir un plafond de dépense mensuel dans le script) ; la relecture manuelle ne tiendra pas à ce volume : elle sert au démarrage, puis on passe à des contrôles automatiques et à un signalement « carte fausse » dans l'appli.

## Alternatives écartées
- Génération à la demande depuis l'appli : coûteuse, lente, et la clé d'API serait exposée.
- Backend Symfony + base de données : inutile tant que des fichiers JSON suffisent.
