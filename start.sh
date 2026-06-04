#!/usr/bin/env bash
set -Eeuo pipefail

MODE="${1:-prod}"

PORT="${PORT:-8000}"

DJANGO_MANAGE="${DJANGO_MANAGE:-manage.py}"

DJANGO_ASGI_APPLICATION="${DJANGO_ASGI_APPLICATION:-project.asgi:application}"
DJANGO_WSGI_APPLICATION="${DJANGO_WSGI_APPLICATION:-project.wsgi:application}"

GUNICORN_APP="${GUNICORN_APP:-${DJANGO_ASGI_APPLICATION}}"
GUNICORN_WORKER_CLASS="${GUNICORN_WORKER_CLASS:-uvicorn.workers.UvicornWorker}"
GUNICORN_WORKERS="${GUNICORN_WORKERS:-4}"
GUNICORN_THREADS="${GUNICORN_THREADS:-4}"
GUNICORN_TIMEOUT="${GUNICORN_TIMEOUT:-60}"
GUNICORN_MAX_REQUESTS="${GUNICORN_MAX_REQUESTS:-500}"

CELERY_APP="${CELERY_APP:-project.celery_app}"
CELERY_BROKER_URL="${CELERY_BROKER_URL:-${REDIS_URL:-redis://redis:6379/0}}"
CELERY_LOGLEVEL="${CELERY_LOGLEVEL:-INFO}"
CELERY_WORKER_HOSTNAME="${CELERY_WORKER_HOSTNAME:-${HOSTNAME:-celery}}"

FLOWER_PORT="${FLOWER_PORT:-8888}"

log() {
  echo "==> $1"
}

sync_dev_deps() {
  if [[ -f "pyproject.toml" ]]; then
    log "Syncing development dependencies"
    uv sync --active
  fi
}

run_dev() {
  sync_dev_deps

  log "Applying migrations"
  python "${DJANGO_MANAGE}" migrate --noinput

  log "Collecting static files"
  python "${DJANGO_MANAGE}" collectstatic --noinput

  log "Starting Django development server"
  exec python -u "${DJANGO_MANAGE}" runserver "0.0.0.0:${PORT}"
}

run_prod() {
  log "Starting Gunicorn"

  exec gunicorn "${GUNICORN_APP}" \
    --worker-class "${GUNICORN_WORKER_CLASS}" \
    --workers "${GUNICORN_WORKERS}" \
    --threads "${GUNICORN_THREADS}" \
    --timeout "${GUNICORN_TIMEOUT}" \
    --max-requests "${GUNICORN_MAX_REQUESTS}" \
    --bind "0.0.0.0:${PORT}" \
    --access-logfile - \
    --error-logfile -
}

run_migrations() {
  log "Applying migrations"
  exec python "${DJANGO_MANAGE}" migrate --noinput
}

run_staticfiles() {
  log "Collecting static files"
  exec python "${DJANGO_MANAGE}" collectstatic --noinput
}

run_celery() {
  log "Starting Celery worker"
  exec celery \
    -A "${CELERY_APP}" \
    worker \
    --loglevel="${CELERY_LOGLEVEL}"
}

run_celery_dev() {
  sync_dev_deps

  if command -v watchfiles >/dev/null 2>&1; then
    log "Starting Celery worker with watchfiles"
    exec watchfiles celery.__main__.main \
      --args "-A ${CELERY_APP} worker --loglevel=${CELERY_LOGLEVEL}"
  fi

  log "watchfiles not found, starting Celery worker without autoreload"
  run_celery
}

run_celery_beat() {
  log "Starting Celery beat"
  rm -f "./celerybeat.pid"

  exec celery \
    -A "${CELERY_APP}" \
    beat \
    --loglevel="${CELERY_LOGLEVEL}" \
    --pidfile=
}

run_celery_beat_dev() {
  sync_dev_deps

  if command -v watchfiles >/dev/null 2>&1; then
    log "Starting Celery beat with watchfiles"
    rm -f "./celerybeat.pid"

    exec watchfiles celery.__main__.main \
      --args "-A ${CELERY_APP} beat --loglevel=${CELERY_LOGLEVEL} --pidfile="
  fi

  log "watchfiles not found, starting Celery beat without autoreload"
  run_celery_beat
}

run_flower() {
  log "Starting Flower"

  exec celery \
    -A "${CELERY_APP}" \
    -b "${CELERY_BROKER_URL}" \
    flower \
    --port="${FLOWER_PORT}"
}

check_backend_health() {
  curl --fail --silent "http://127.0.0.1:${PORT}/graphql/v1/" >/dev/null
}

check_celery_health() {
  celery \
    -A "${CELERY_APP}" \
    inspect ping \
    -d "celery@${CELERY_WORKER_HOSTNAME}" \
    --timeout=5
}

check_celery_beat_health() {
  kill -0 1
  grep -aq "celery" /proc/1/cmdline
  grep -aq "beat" /proc/1/cmdline
}

case "${MODE}" in
  dev)
    run_dev
    ;;

  prod)
    run_prod
    ;;

  migrations)
    run_migrations
    ;;

  staticfiles)
    run_staticfiles
    ;;

  celery|celeryworker)
    run_celery
    ;;

  celery-dev|celeryworker-dev)
    run_celery_dev
    ;;

  celery-beat|celerybeat)
    run_celery_beat
    ;;

  celery-beat-dev|celerybeat-dev)
    run_celery_beat_dev
    ;;

  flower)
    run_flower
    ;;

  healthcheck)
    check_backend_health
    ;;

  celery-health)
    check_celery_health
    ;;

  celery-beat-health)
    check_celery_beat_health
    ;;

  *)
    echo "Unknown mode: ${MODE}"
    echo "Use one of:"
    echo "  dev"
    echo "  prod"
    echo "  migrations"
    echo "  staticfiles"
    echo "  celery"
    echo "  celery-dev"
    echo "  celery-beat"
    echo "  celery-beat-dev"
    echo "  flower"
    echo "  healthcheck"
    echo "  celery-health"
    echo "  celery-beat-health"
    exit 2
    ;;
esac
