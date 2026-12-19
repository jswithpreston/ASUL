#!/usr/bin/env bash
# Nightly backup: Postgres dump + uploads. Run from cron on the server (see deploy/README.md).
# Usage: deploy/backup.sh [backup-dir]   Env: PG_CONTAINER (default asul-postgres-1), KEEP_DAYS (default 14)
set -euo pipefail
DIR="${1:-./backups}"
PG="${PG_CONTAINER:-asul-postgres-1}"
KEEP="${KEEP_DAYS:-14}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$DIR"
docker exec "$PG" pg_dump -U asul -d asul --no-owner --format=custom > "$DIR/asul-$STAMP.dump"
[ -d uploads ] && tar -czf "$DIR/uploads-$STAMP.tgz" uploads || true
find "$DIR" -name 'asul-*.dump' -mtime +"$KEEP" -delete
find "$DIR" -name 'uploads-*.tgz' -mtime +"$KEEP" -delete
echo "backup ok: $DIR/asul-$STAMP.dump ($(du -h "$DIR/asul-$STAMP.dump" | cut -f1))"
