# API and phone app together on the demo project. Open the Network URL on your phone.
dev project="data/projects/alpha":
    #!/usr/bin/env bash
    set -euo pipefail
    bun apps/cli/src/main.ts serve --project "{{project}}" --demo &
    api=$!
    trap 'kill $api 2>/dev/null' EXIT INT TERM
    bun run --cwd apps/web dev

# Same over HTTPS, so the phone camera and mic work.
dev-phone project="data/projects/alpha":
    #!/usr/bin/env bash
    set -euo pipefail
    bun apps/cli/src/main.ts serve --project "{{project}}" --demo &
    api=$!
    trap 'kill $api 2>/dev/null' EXIT INT TERM
    bun run --cwd apps/web dev:phone

# API on :8787 against a real project folder (writes to it).
serve project="data/projects/alpha":
    bun apps/cli/src/main.ts serve --project "{{project}}"

web:
    bun run --cwd apps/web dev

test:
    bun test

check:
    bunx oxlint && bunx oxfmt --write . && bunx knip

check-ci:
    bunx oxlint --deny-warnings && bunx oxfmt --check . && bunx knip

types:
    bunx tsc -b

validate-data dir:
    bun packages/core/scripts/validate-data.ts "{{dir}}"

validate-eval set="eval" projects="data/projects":
    bun packages/core/scripts/validate-eval.ts "{{set}}" "{{projects}}"

strip-exif dir:
    bun packages/core/scripts/strip-exif.ts "{{dir}}"
