# BASE INITIALE DU TP : volontairement imparfaite, laboratoire local uniquement.
# Node 24 est compatible avec Angular 20.3 ; la variante complete est conservee.
FROM node:24

WORKDIR /app
COPY package.json package-lock.json ./
# Les outils et dependances de developpement restent dans l'image initiale.
RUN npm ci
COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=4000
EXPOSE 4000

# Pas de USER non-root ni de HEALTHCHECK : constats a corriger pendant le TP.
CMD ["node", "dist/project/server/server.mjs"]
