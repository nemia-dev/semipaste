# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=22
ARG APP_UID=1000
ARG APP_GID=1000

#############
# BASE
#############

FROM node:${NODE_VERSION}-alpine AS base

ARG APP_UID=1000
ARG APP_GID=1000

ENV APP_HOME=/app

WORKDIR ${APP_HOME}

RUN set -eux; \
    if grep -qE "^[^:]+:[^:]*:${APP_GID}:" /etc/group; then \
        addgroup -S app; \
    else \
        addgroup -g "${APP_GID}" -S app; \
    fi; \
    if grep -qE "^[^:]+:[^:]*:${APP_UID}:" /etc/passwd; then \
        adduser -D -G app app; \
    else \
        adduser -D -u "${APP_UID}" -G app app; \
    fi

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
