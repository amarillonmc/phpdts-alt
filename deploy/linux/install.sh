#!/bin/sh
set -eu
umask 077
cd -P -- "$(dirname -- "$0")"
if [ "$(uname -m)" != x86_64 ]; then
  echo 'This package requires an x86-64 Linux server.' >&2
  exit 1
fi
exec ./runtime/node dist/manage.mjs setup "$@"
