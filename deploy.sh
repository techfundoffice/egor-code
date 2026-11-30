#!/bin/sh
# Pull main, rebuild the server and web app from source, and restart EGOR Code.
# Run as the egor user on the host: /opt/egor-code/deploy.sh
# Requires passwordless sudo for systemctl restart egor-code.
set -eu
cd /opt/egor-code
git fetch origin
git checkout main
git pull --ff-only origin main
export PATH="/usr/local/bin:/opt/egor-code/node_modules/.bin:${PATH:-}"
vp i
vp run --filter @t3tools/web build
vp run --filter t3 build:bundle
sudo systemctl restart egor-code
