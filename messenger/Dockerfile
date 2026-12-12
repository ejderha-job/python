FROM node:22-alpine AS build

ARG PNPM_VERSION=10.33.0

WORKDIR /backend

RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate

COPY ./package.json ./pnpm-lock.yaml /backend/

RUN ["pnpm", "i", "--frozen-lockfile"]

COPY . /backend

RUN ["pnpm", "build"]

FROM node:22-alpine

ARG PNPM_VERSION=10.33.0

WORKDIR /backend

RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate

COPY ./package.json ./pnpm-lock.yaml /backend/

RUN ["pnpm", "i", "--frozen-lockfile", "-P"]

COPY --from=build /backend/dist ./dist

CMD ["node", "dist/main.js"]
