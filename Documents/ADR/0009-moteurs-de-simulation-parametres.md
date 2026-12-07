# 0009. Mini-jeux et schémas : des moteurs paramétrés

- **Date** : 2026-12-07
- **Statut** : Acceptée (validée le 2026-12-07)
- **Source** : discussion de cadrage avec Claude (5 décembre 2026)

## Contexte
Les mini-jeux et les schémas des cartes à lire sont le point fort d'Ingenyx (ADR 0011), mais un LLM ne peut pas écrire de manière fiable du code de simulation nouveau chaque nuit. Il peut en revanche choisir et régler un composant existant.

## Décision
- On développe à la main une petite bibliothèque de **moteurs** React réutilisables. Premiers moteurs, testés dans la maquette :
  - **graphe + curseur** : la descente de gradient (taille du pas) ;
  - **circuit LED** : régler une résistance pour obtenir le bon courant (loi d'Ohm) ;
  - **neurone** : allumer des entrées pour activer la sortie (porte ET) ;
  - **bits** : allumer des bits pour écrire un nombre en binaire ;
  - **tri rapide** : classer des éléments dans deux catégories (capteur / actionneur) ;
  - **QCM / vrai-faux** : pour les défis de révision.
  Plus tard : réponse d'un système asservi (PID), petit réseau de neurones, ondes.
- Pour les cartes à lire, même principe avec des **moteurs de schéma** : diagramme de blocs et flèches (ex. boucle fermée), barres de probabilités (ex. prochain mot d'un LLM), formule illustrée (ex. triangle U = R × I), courbe.
- Une carte ne contient **pas de code** : elle référence un moteur et lui donne des paramètres en JSON (valeurs initiales, bornes des curseurs, éléments à trier, blocs du schéma, question).
- Chaque moteur a son propre **schéma de paramètres** ; le script de génération (ADR 0008) ne peut produire que des paramètres valides pour un moteur existant.

## Conséquences
- **Positives** : interactivité fiable et sûre (aucun code généré exécuté sur le téléphone) ; un moteur sert à des dizaines de cartes ; ajouter un moteur enrichit tout le flux.
- **Négatives / risques** : la variété des mini-jeux et des schémas est limitée par le nombre de moteurs ; chaque moteur demande un vrai travail de développement et de design.

## Alternatives écartées
- Faire générer le code de chaque simulation par l'IA : risques de bugs et de sécurité, et impossible à relire chaque nuit.
- Pas de cartes interactives : perd l'aspect « Brilliant ».
