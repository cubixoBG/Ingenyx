# Contexte de build : la racine du dépôt (le schéma des cartes vient de mobile/, partagé avec l'appli).
FROM node:24-alpine
ENV TZ=Europe/Paris DATA_DIR=/data
WORKDIR /app
# Dépendances dans /app/node_modules : visibles depuis generator/ et depuis mobile/src/cards/.
COPY generator/package.json generator/package-lock.json ./
RUN npm ci --omit=dev
COPY mobile/src/cards/schema.ts mobile/src/cards/
COPY generator/src generator/src

ENTRYPOINT ["node_modules/.bin/tsx", "generator/src/generer.ts"]
