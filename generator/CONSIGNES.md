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

## 2. Écrire 3 cartes par thème

Thèmes et progression : `generator/src/config.ts` (`PARCOURS`). Pour chacun des 6 thèmes de cours (`ia`, `robotique`, `electronique`, `physique`, `informatique`, `aeronautique`), écris `/tmp/brut/<thème>.json` :

```json
{ "cartes": [ { "id": "x", "kind": "lecture", "theme": "ia", "level": "debutant", "notion": "…", "title": "…", "body": "…", "exemple": "…", "source": "…" } ] }
```

- Poursuis la progression du parcours après les titres déjà écrits, en variant les angles. Monte le niveau quand les bases sont couvertes.
- `source` commence **exactement** par l'une des références de `PARCOURS[thème].sources`, éventuellement suivie d'un chapitre.

Pour `nouvelles-techno`, lis `/tmp/brut/articles.json` et écris `/tmp/brut/nouvelles-techno.json` :

```json
{ "cartes": [ { "article": 3, "preuve": "phrase copiée mot pour mot du titre ou du résumé", "carte": { …, "theme": "nouvelles-techno", "source": "x" } } ] }
```

- Choisis 3 articles qui présentent une vraie nouveauté technique ou scientifique (pas de marketing, pas d'annonce commerciale ou financière). Une carte par article, qui explique la nouveauté simplement et la relie à une notion de base.
- La carte ne dit rien qui ne soit pas dans le titre ou le résumé. La source est remplie par le script.
- Si `articles.json` est vide (flux injoignables), n'écris pas ce fichier.

Format exact d'une carte : `mobile/src/cards/schema.ts`. Exemples des nouveaux types : les premières cartes de `mobile/src/cards/starter.json` (lis-les, ne les recopie pas). Règles de variété : `Documents/ADR/0016-cartes-variees.md`.

### Règles d'écriture

- Français. Un terme technique anglais est donné entre parenthèses à sa première apparition, par exemple « taux d'apprentissage (learning rate) ».
- Le lecteur est débutant et curieux, il swipe sur son téléphone : raconte quelque chose d'intéressant (à quoi ça sert, pourquoi on l'a inventé, ce qui se passe quand ça rate, où on le croise). Une équation seule n'apprend rien. Pas de jargon non expliqué, pas de calcul de tête.
- Titre de quelques mots, qui donne envie de lire.
- `"lecture"` : `body` de 250 à 450 caractères (la veille peut être plus courte si le résumé l'est). `exemple` conseillé : une situation concrète, 150 caractères environ. `analogy` facultative. Au plus 600 caractères pour les trois ensemble, 450 si la carte a un schéma.
- `diagram` est **facultatif** : n'en mets un que s'il aide à comprendre.
  - `"etapes"` : 2 à 5 étapes courtes (40 caractères au plus) reliées par des flèches (`boucle: true` si ça recommence).
  - `"comparaison"` : 2 colonnes (`title`, 1 à 4 `points` de quelques mots).
  - `"barres"` : 2 à 6 valeurs de 0 à 100, `unit` si ce ne sont pas des %. Si les chiffres sont illustratifs, dis-le dans `caption`.
  - `"formule"` : **une au plus par thème**, et seulement si le texte explique ce qu'elle raconte.
- Mini-jeux. Tous ont `contexte` (obligatoire : 1 ou 2 phrases qui posent la situation et rappellent ce qu'il faut savoir pour jouer, sans donner la réponse), `question` et `explanation` (pourquoi). On doit pouvoir y jouer sans avoir vu la lecture.
  - `"tri"` : 2 `categories`, 3 à 6 `items` (`label`, `categorie` 0 ou 1, `pourquoi`). Marche aussi en Vrai / Faux.
  - `"ordre"` : 3 à 5 `steps` écrites dans le bon ordre (l'appli mélange). Un seul ordre doit être possible.
  - `"curseur"` : estimer une valeur (`min`, `max`, `step`, `unit`, `answer`, `tolerance`). Pour un ordre de grandeur surprenant, pas pour un calcul. Le curseur part de `min`.
  - `"paires"` : 3 ou 4 `pairs` (`terme` de 1 à 3 mots, `definition` de 50 caractères au plus).
  - `"defi"` : QCM de 2 à 4 choix, `answer` = index du bon choix en partant de 0. **Un au plus par thème**, sur une situation concrète.
- 3 cartes par thème, dans cet ordre : une lecture, un mini-jeu sur cette lecture (**même valeur de `notion`** pour les 6 thèmes de cours), puis un second mini-jeu ou une seconde lecture, sur une autre notion. Sur l'ensemble du lot, vise autant de lectures que de jeux et utilise les 5 types de jeu ; jamais deux fois le même type dans un thème.
- `level` : `"debutant"`, `"intermediaire"` ou `"avance"`. `notion` : identifiant court en kebab-case. `id` : `"x"` (remplacé par le script).
- N'invente aucun fait, chiffre ou référence. En cas de doute, n'écris pas la carte.

## 3. Vérifier et publier

```bash
npx --prefix generator tsx generator/src/assembler.ts ../lots /tmp/brut
```

Le script rejette les cartes invalides et dit pourquoi. Si des cartes sont rejetées, corrige le fichier du thème et relance le script **une fois** (les cartes déjà acceptées ne sont pas publiées deux fois, à condition de garder leur titre). Puis :

```bash
cd ../lots && git add -A && git commit -m "Lot du $(date +%F)" && git push origin claude/lots
```

Si tu dois t'arrêter avant la fin, lance quand même l'assembleur et pousse ce qui est fait : l'appli affichera les cartes manquantes.
