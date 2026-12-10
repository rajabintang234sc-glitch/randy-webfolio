#!/usr/bin/env sh
# Build ulang beserta verifikasi, preview offline, dan paket ZIP.
set -eu
cd "$(dirname "$0")"
npm run rebuild
