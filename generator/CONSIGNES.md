# Consignes de la tâche de nuit : lot de cartes du jour

Tu es la tâche planifiée qui écrit chaque nuit les nouvelles cartes d'Ingenyx (décision : `Documents/ADR/0013-generation-par-tache-planifiee.md`). Tu travailles seul : ne pose aucune question, va jusqu'au bout.

Ne modifie **jamais** le code ni la branche de travail du dépôt. Tu n'écris que sur la branche `claude/lots`.

## 1. Préparer

```bash
bash generator/preparer.sh            # dépendances + branche claude/lots dans ../lots
mkdir -p /tmp/brut
# NODE_USE_ENV_PROXY : le fetch de Node passe alors par le proxy réseau de l'environnement cloud.
NODE_USE_ENV_PROXY=1 npx --prefix generator tsx generator/src/articles.ts ../lots /tmp/brut
```

`../lots/historique.json` liste, par thème, les titres déjà écrits : ne les refais pas.

## 2. Écrire 6 cartes par thème

Thèmes et progression : `generator/src/config.ts` (`PARCOURS`). Pour chacun des 6 thèmes de cours (`ia`, `robotique`, `electronique`, `physique`, `informatique`, `aeronautique`), écris `/tmp/brut/<thème>.json` :

```json
{ "cartes": [ { "id": "x", "kind": "lecture", "theme": "ia", "level": "debutant", "notion": "…", "title": "…", "body": "…", "diagram": { … }, "source": "…" } ] }
```

- Poursuis la progression du parcours après les titres déjà écrits, en variant les angles. Monte le niveau quand les bases sont couvertes.
- `source` commence **exactement** par l'une des références de `PARCOURS[thème].sources`, éventuellement suivie d'un chapitre.

Pour `nouvelles-techno`, lis `/tmp/brut/articles.json` et écris `/tmp/brut/nouvelles-techno.json` :

```json
{ "cartes": [ { "article": 3, "preuve": "phrase copiée mot pour mot du titre ou du résumé", "carte": { …, "theme": "nouvelles-techno", "source": "x" } } ] }
```

- Choisis 6 articles qui présentent une vraie nouveauté technique ou scientifique (pas de marketing, pas d'annonce commerciale ou financière). Une carte par article, qui explique la nouveauté simplement et la relie à une notion de base.
- La carte ne dit rien qui ne soit pas dans le titre ou le résumé. La source est remplie par le script.
- Si `articles.json` est vide (flux injoignables), n'écris pas ce fichier.

Format exact d'une carte : `mobile/src/cards/schema.ts`. Exemples : `mobile/src/cards/starter.json`.

### Règles d'écriture

- Français. Un terme technique anglais est donné entre parenthèses à sa première apparition, par exemple « taux d'apprentissage (learning rate) ».
- Cartes courtes : un titre de quelques mots, un texte de 2 ou 3 phrases (280 caractères environ).
- `"lecture"` : `body`, `diagram` (`"barres"` avec 2 à 6 items de valeur 0 à 100, ou `"formule"` avec une expression et 1 à 5 symboles expliqués), `analogy` facultative. Si les chiffres des barres sont illustratifs, dis-le dans `caption`.
- `"defi"` : QCM de 2 à 4 choix, `answer` = index du bon choix en partant de 0, `explanation` qui dit pourquoi.
- Moitié lectures, moitié défis, jamais plus de deux lectures d'affilée. Un défi porte sur une notion qu'une lecture précédente a posée.
- `level` : `"debutant"`, `"intermediaire"` ou `"avance"`. `notion` : identifiant court en kebab-case. `id` : `"x"` (remplacé par le script).
- N'invente aucun fait, chiffre ou référence. En cas de doute, n'écris pas la carte.

## 3. Vérifier et publier

```bash
npx --prefix generator tsx generator/src/assembler.ts ../lots /tmp/brut
```

Le script rejette les cartes invalides et dit pourquoi. Si des cartes sont rejetées, corrige le fichier du thème et relance le script **une fois**. Puis :

```bash
cd ../lots && git add -A && git commit -m "Lot du $(date +%F)" && git push origin claude/lots
```

Si tu dois t'arrêter avant la fin, lance quand même l'assembleur et pousse ce qui est fait : l'appli affichera les cartes manquantes.
