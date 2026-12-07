# 0002. Usage personnel, un seul utilisateur

- **Date** : 2026-12-07
- **Statut** : Acceptée
- **Source** : discussion de cadrage avec Claude (5 décembre 2026)

## Contexte
L'idée de départ ressemblait à un TikTok éducatif grand public. Mais le besoin réel est personnel : apprendre soi-même l'IA, la robotique et l'ingénierie. Un produit grand public impose comptes, recommandation, modération et gros backend, ce qui ralentit beaucoup le projet.

## Décision
Ingenyx est conçu pour **un seul utilisateur** (Morgan). Pas de comptes, pas d'inscription, pas de fonctions sociales. La progression est stockée sur l'appareil.

## Conséquences
- **Positives** : architecture beaucoup plus simple (pas de backend applicatif, pas d'authentification) ; on se concentre sur le contenu et l'expérience d'apprentissage.
- **Négatives / risques** : la progression est liée à un appareil (prévoir un export/import JSON pour ne pas la perdre) ; passer plus tard au multi-utilisateur demandera de revoir le stockage et d'ajouter un backend.

## Alternatives écartées
- Appli grand public avec comptes et recommandation : trop lourde pour le besoin actuel.
