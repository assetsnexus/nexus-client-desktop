#!/usr/bin/env sh
# Update the Nexus desktop app (alias for install.sh — install and update are
# the same operation).
set -e
exec node "$(dirname "$0")/scripts/update.mjs" "$@"
