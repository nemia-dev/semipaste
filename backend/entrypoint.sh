#!/usr/bin/env bash
set -Eeuo pipefail

DB_SOURCE="${DB_SOURCE:-container}"
REDIS_URL="${REDIS_URL:-redis://redis:6379/0}"

log() {
  echo "==> $1"
}

resolve_database_env() {
  case "${DB_SOURCE}" in
    container)
      export DB_HOST="${CONTAINER_DATABASE_HOST:-database}"
      export DB_NAME="${CONTAINER_DATABASE_NAME:-postgres}"
      export DB_USER="${CONTAINER_DATABASE_USER:-postgres}"
      export DB_PASS="${CONTAINER_DATABASE_PASS:-password}"
      export DB_PORT="${CONTAINER_DATABASE_PORT:-5432}"
      ;;

    remote)
      export DB_HOST="${DATABASE_HOST:-database}"
      export DB_NAME="${DATABASE_NAME:-postgres}"
      export DB_USER="${DATABASE_USER:-postgres}"
      export DB_PASS="${DATABASE_PASS:-password}"
      export DB_PORT="${DATABASE_PORT:-5432}"
      ;;

    *)
      echo "Unknown DB_SOURCE: ${DB_SOURCE}" >&2
      exit 2
      ;;
  esac

  export POSTGRES_HOST="${DB_HOST}"
  export POSTGRES_DB="${DB_NAME}"
  export POSTGRES_USER="${DB_USER}"
  export POSTGRES_PASSWORD="${DB_PASS}"
  export POSTGRES_PORT="${DB_PORT}"
  export CELERY_BROKER_URL="${CELERY_BROKER_URL:-${REDIS_URL}}"
}

postgres_ready() {
python <<'PY'
import os
import sys

import psycopg2

try:
    connection = psycopg2.connect(
        dbname=os.environ["DB_NAME"],
        user=os.environ["DB_USER"],
        password=os.environ["DB_PASS"],
        host=os.environ["DB_HOST"],
        port=os.environ["DB_PORT"],
        connect_timeout=5,
    )
except psycopg2.OperationalError:
    sys.exit(1)

connection.close()
sys.exit(0)
PY
}

wait_for_database() {
  until postgres_ready; do
    log "Waiting for PostgreSQL to become available..."
    sleep 1
  done

  log "PostgreSQL is available"
}

resolve_database_env

if [[ "${WAIT_FOR_DATABASE:-1}" == "1" ]]; then
  wait_for_database
fi

exec "$@"
