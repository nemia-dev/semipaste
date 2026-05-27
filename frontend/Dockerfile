# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=22

#############
# BASE
#############

FROM node:${NODE_VERSION}-alpine AS base

ENV APP_HOME=/app

WORKDIR ${APP_HOME}

RUN addgroup -g 1000 app \
    && adduser -D -u 1000 -G app app

#############
# DEPS
#############

FROM base AS deps

COPY package.json ./
COPY package-lock.json* ./
COPY yarn.lock* ./
COPY pnpm-lock.yaml* ./

RUN --mount=type=cache,target=/root/.npm \
    if [ -f package-lock.json ]; then npm ci; \
    elif [ -f yarn.lock ]; then corepack enable && yarn install --frozen-lockfile; \
    elif [ -f pnpm-lock.yaml ]; then corepack enable && pnpm install --frozen-lockfile; \
    else npm install; \
    fi

#############
# DEV
#############

FROM base AS dev

ENV NODE_ENV=development

COPY --from=deps ${APP_HOME}/node_modules ./node_modules
COPY --chown=app:app . .

USER app

#############
# BUILD
#############

FROM base AS build

ENV NODE_ENV=production

COPY --from=deps ${APP_HOME}/node_modules ./node_modules
COPY --chown=app:app . .

RUN if grep -q '"relay"' package.json; then npm run relay; else echo "No relay script"; fi \
    && npm run build
