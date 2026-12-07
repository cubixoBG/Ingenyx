# Déploiement sur le VPS

Stack `~/stacks/ingenyx` (clone du dépôt, branche `dev`). Décision : [ADR 0008](../Documents/ADR/0008-generation-de-contenu-sur-le-vps.md).

- `lots` : nginx sert `data/public/` sur `https://ingenyx.morgan-bonne.fr` (`index.json` + `lots/AAAA-MM-JJ.json`).
- `generateur` : lancé chaque nuit par `deploy/generer.sh` (crontab de mwaa), écrit le lot du jour.
- `data/prive/` : historique des cartes et dépense du mois, jamais servis.

```bash
cd ~/stacks/ingenyx/deploy
cp .env.example .env && nano .env          # clé d'API Claude, plafond
docker compose up -d lots                   # serveur des lots
./generer.sh                                # générer à la main
docker compose run --rm generateur --brouillon --themes=ia --cartes=5   # essai, non publié
```

Crontab : `15 2 * * * /home/mwaa/stacks/ingenyx/deploy/generer.sh >> /home/mwaa/stacks/ingenyx/data/generation.log 2>&1`
