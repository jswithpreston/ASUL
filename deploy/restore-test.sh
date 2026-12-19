#!/usr/bin/env bash
# Restore test: load the newest dump into a throwaway database and compare row counts with the live one.
# Never touches the live database. Usage: deploy/restore-test.sh [backup-dir]
set -euo pipefail
DIR="${1:-./backups}"
PG="${PG_CONTAINER:-asul-postgres-1}"
LATEST="$(ls -1t "$DIR"/asul-*.dump | head -1)"
TMP="asul_restore_test"
q() { docker exec "$PG" psql -U asul -d "$1" -tAc "$2"; }
echo "restoring $LATEST into $TMP"
docker exec "$PG" psql -U asul -d postgres -qc "DROP DATABASE IF EXISTS $TMP" -c "CREATE DATABASE $TMP"
docker exec -i "$PG" pg_restore -U asul -d "$TMP" --no-owner < "$LATEST"
fail=0
for t in programmes faculties campuses pages gallery enquiries payload_migrations; do
  a="$(q asul "select count(*) from $t")"; b="$(q $TMP "select count(*) from $t")"
  if [ "$a" = "$b" ]; then echo "ok   $t: $a rows"; else echo "DIFF $t: live=$a restored=$b"; fail=1; fi
done
docker exec "$PG" psql -U asul -d postgres -qc "DROP DATABASE $TMP"
[ "$fail" = 0 ] && echo "RESTORE TEST PASSED" || { echo "RESTORE TEST FAILED"; exit 1; }
