#!/bin/bash
# Publie les lots écrits par la tâche de nuit (branche claude/lots, ADR 0013) dans data/public, servi par nginx.
# Lancé toutes les heures par la crontab de mwaa.
set -euo pipefail
cd "$(dirname "$0")/.."
git fetch -q origin claude/lots:refs/remotes/origin/claude/lots
mkdir -p data/public
git archive origin/claude/lots | tar -x -C data/public --exclude=README.md --exclude=historique.json
