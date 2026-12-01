#!/bin/sh

set -eu

suite="${1:-all}"
if [ "$#" -gt 0 ]; then
  shift
fi

case "$suite" in
  all)
    echo "==> Running all tests (args: $*)"
    exec npx playwright test --grep '.*' "$@"
    ;;
  sanity|regression|web|api|master|datadriven|db)
    echo "==> Running '$suite' tests (args: $*)"
    exec npm run "test:$suite" -- "$@"
    ;;
  e2e)
    echo "==> Running end-to-end tests (args: $*)"
    exec npm run test:e2e -- "$@"
    ;;
  *)
    echo "Error: Unknown test suite '$suite'." >&2
    echo "Usage: $0 {all|sanity|regression|web|api|master|e2e|datadriven|db} [playwright-args...]" >&2
    exit 1
    ;;
esac
