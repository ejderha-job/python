FROM node:22-alpine AS build

WORKDIR /backend

COPY ./package.json /backend
COPY ./pnpm-lock.yaml /backend

RUN ["pnpm", "i", "--frozen-lockfile"]

COPY . /backend

RUN ["pnpm", "build"]

FROM node:22-alpine

WORKDIR /backend

COPY ./package.json /backend
COPY ./pnpm-lock.yaml /backend

RUN ["pnpm", "i", "--frozen-lockfile", "-P"]

COPY --from=build /backend/dist ./dist

CMD ["node", "dist/main.js"]