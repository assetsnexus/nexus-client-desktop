#!/usr/bin/env sh
# Build and install/update the Nexus desktop app for this OS.
# Thin wrapper around scripts/install.mjs (Linux/macOS).
set -e
exec node "$(dirname "$0")/scripts/install.mjs" "$@"
