#!/bin/bash
# Prépare la tâche de nuit (generator/CONSIGNES.md) : dépendances et branche claude/lots dans ../lots.
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci --prefix generator --no-audit --no-fund
# Le schéma des cartes (mobile/src/cards) importe zod : on lui donne les dépendances du générateur.
ln -sfn generator/node_modules node_modules
git fetch -q origin claude/lots:refs/remotes/origin/claude/lots
[ -d ../lots ] || git worktree add -q -B claude/lots ../lots origin/claude/lots
