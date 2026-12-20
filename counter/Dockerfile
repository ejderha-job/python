FROM node:22-alpine

ARG PNPM_VERSION=10.33.0

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate

COPY ./package.json ./pnpm-lock.yaml ./

RUN ["pnpm", "i", "--frozen-lockfile", "-P"]

COPY ./src ./src

ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001

CMD ["node", "src/server.js"]
