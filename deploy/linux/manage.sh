#!/bin/sh
set -eu
umask 077
cd -P -- "$(dirname -- "$0")"
exec ./runtime/node dist/manage.mjs "$@"
