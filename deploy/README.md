# Déploiement sur le VPS

Stack `~/stacks/ingenyx` (clone du dépôt, branche `dev`). Décision : [ADR 0013](../Documents/ADR/0013-generation-par-tache-planifiee.md).

- Chaque nuit à 3h, une tâche planifiée Claude Code suit [generator/CONSIGNES.md](../generator/CONSIGNES.md) et pousse le lot du jour sur la branche `claude/lots`.
- `deploy/publier.sh` (crontab de mwaa, toutes les heures) copie cette branche dans `data/public/`.
- `lots` : nginx sert `data/public/` sur `https://ingenyx.morgan-bonne.fr` (`index.json` + `lots/AAAA-MM-JJ.json`).

```bash
cd ~/stacks/ingenyx/deploy
cp .env.example .env
docker compose up -d lots
```

Crontab : `5 * * * * /home/mwaa/stacks/ingenyx/deploy/publier.sh >> /home/mwaa/stacks/ingenyx/data/publication.log 2>&1`

Version web de l'appli (`https://ingenyx.morgan-bonne.fr/app/`, non répertoriée), construite sur le PC puis copiée :

```bash
cd mobile && npx expo export -p web && ssh vps "rm -rf stacks/ingenyx/site/app" && scp -r dist vps:stacks/ingenyx/site/app
```
