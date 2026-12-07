#!/bin/bash
# Lancé chaque nuit par la crontab de mwaa : met à jour le code, reconstruit et génère le lot du jour.
# Journal : ~/stacks/ingenyx/data/generation.log
set -euo pipefail
cd "$(dirname "$0")"
git -C .. pull -q --ff-only
docker compose --profile cron build -q generateur
docker compose run --rm generateur
date > ../data/derniere-reussite.txt
