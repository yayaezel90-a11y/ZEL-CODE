#!/usr/bin/env bash
set -euo pipefail
node --check src/app.js
node --check server.js
npm run build
