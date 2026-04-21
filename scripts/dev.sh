#!/bin/sh
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [ -x "$ROOT/.node/bin/node" ]; then
  export PATH="$ROOT/.node/bin:$PATH"
fi

exec npm run dev "$@"
