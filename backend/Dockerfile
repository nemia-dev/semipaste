# syntax=docker/dockerfile:1.7

ARG PYTHON_VERSION=3.12.13
ARG UV_VERSION=0.9.5

#############
# BASE
#############

FROM python:${PYTHON_VERSION}-slim-bookworm AS base

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    APP_HOME=/code \
    VIRTUAL_ENV=/opt/venv \
    UV_PROJECT_ENVIRONMENT=/opt/venv \
    UV_LINK_MODE=copy \
    PATH="/opt/venv/bin:/home/django/.local/bin:${PATH}"

WORKDIR ${APP_HOME}

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        bash \
        curl \
        gettext \
        libpq5 \
    && rm -rf /var/lib/apt/lists/*

#############
# UV BASE
#############

FROM base AS uv-base

COPY --from=ghcr.io/astral-sh/uv:${UV_VERSION} /uv /uvx /usr/local/bin/

RUN groupadd -g 1000 django \
    && useradd -m -u 1000 -g 1000 -d /home/django -s /bin/bash django \
    && mkdir -p \
        ${APP_HOME} \
        ${APP_HOME}/apps_static \
        ${APP_HOME}/media \
        ${VIRTUAL_ENV} \
    && chown -R django:django \
        /home/django \
        ${APP_HOME}/apps_static \
        ${APP_HOME}/media \
        ${VIRTUAL_ENV} \
    && chmod 755 ${APP_HOME}

#############
# BUILDER - PROD DEPS
#############

FROM uv-base AS builder

COPY pyproject.toml uv.lock ./

RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync \
        --frozen \
        --active \
        --no-dev \
        --no-editable \
        --no-install-project

#############
# DEV
#############

FROM uv-base AS dev

USER django

COPY --chown=django:django pyproject.toml uv.lock ./

RUN --mount=type=cache,target=/home/django/.cache/uv,uid=1000,gid=1000 \
    uv sync --frozen --active

# Source code is expected to be bind-mounted in dev:
#   ./backend:/code

#############
# PROD
#############

FROM base AS prod

RUN groupadd -g 1000 django \
    && useradd -m -u 1000 -g 1000 -d /home/django -s /bin/bash django \
    && mkdir -p \
        ${APP_HOME}/apps_static \
        ${APP_HOME}/media \
    && chown -R django:django \
        ${APP_HOME}/apps_static \
        ${APP_HOME}/media \
    && chmod 755 ${APP_HOME}

COPY --from=builder ${VIRTUAL_ENV} ${VIRTUAL_ENV}

COPY --chown=django:django . ${APP_HOME}

RUN sed -i 's/\r$//g' ${APP_HOME}/start.sh \
    && chmod +x ${APP_HOME}/start.sh

USER django
