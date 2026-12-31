#!/bin/sh
# Render's free plan has no release step, so prepare the database here.
set -e
python manage.py migrate --noinput
python manage.py seed_demo --if-empty
exec gunicorn backend.wsgi:application --bind "0.0.0.0:${PORT:-8000}" \
  --workers 1 --threads 4 --access-logfile -
