#!/bin/bash
# Tipos y lint antes de que Claude termine. Si algo falla, Claude recibe el error y lo corrige.
cd "$CLAUDE_PROJECT_DIR" || exit 0
[ -d node_modules ] || exit 0
{ npx tsc -b && npm run -s lint; } 1>&2 || exit 2
