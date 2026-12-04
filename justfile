# Pass recipe parameters as positional arguments so shebang recipes can use "$@".
# This keeps photo paths with spaces intact and works on older just versions.
set positional-arguments

# List the recipes.
default:
    @just --list

# Install dependencies (Bun 1.4.4).
install:
    bun install

# --- develop -----------------------------------------------------------

# Serve the JSON API on :8787 (the phone app proxies /api here).
# Defaults: project=data/projects/alpha, port=8787. Arguments may be named
# (`just serve project=data/projects/beta port=9000`) or positional.
serve *args:
    #!/usr/bin/env bash
    set -euo pipefail
    project="data/projects/alpha"
    port="8787"
    positional=()
    for arg in "$@"; do
        case "$arg" in
            project=*) project="${arg#project=}" ;;
            port=*) port="${arg#port=}" ;;
            *=*) echo "serve: unknown argument '$arg' (use project=... or port=...)" >&2; exit 2 ;;
            *) positional+=("$arg") ;;
        esac
    done
    if (( ${#positional[@]} > 2 )); then
        echo "serve: too many arguments (expected at most project and port)" >&2
        exit 2
    fi
    if (( ${#positional[@]} > 0 )); then project="${positional[0]}"; fi
    if (( ${#positional[@]} > 1 )); then port="${positional[1]}"; fi
    if [[ -z "$project" ]]; then
        echo "serve: project must not be empty" >&2
        exit 2
    fi
    if [[ -z "$port" ]]; then
        echo "serve: port must not be empty" >&2
        exit 2
    fi
    exec bun apps/cli/src/main.ts serve --project "$project" --port "$port"

# Serve the replay-only demo on a throwaway copy of the project.
# Same arguments as `serve`.
demo *args:
    #!/usr/bin/env bash
    set -euo pipefail
    project="data/projects/alpha"
    port="8787"
    positional=()
    for arg in "$@"; do
        case "$arg" in
            project=*) project="${arg#project=}" ;;
            port=*) port="${arg#port=}" ;;
            *=*) echo "demo: unknown argument '$arg' (use project=... or port=...)" >&2; exit 2 ;;
            *) positional+=("$arg") ;;
        esac
    done
    if (( ${#positional[@]} > 2 )); then
        echo "demo: too many arguments (expected at most project and port)" >&2
        exit 2
    fi
    if (( ${#positional[@]} > 0 )); then project="${positional[0]}"; fi
    if (( ${#positional[@]} > 1 )); then port="${positional[1]}"; fi
    if [[ -z "$project" ]]; then
        echo "demo: project must not be empty" >&2
        exit 2
    fi
    if [[ -z "$port" ]]; then
        echo "demo: port must not be empty" >&2
        exit 2
    fi
    exec bun apps/cli/src/main.ts serve --project "$project" --port "$port" --demo

# Run the phone app on :5173 against the API on :8787.
web:
    bun run --cwd apps/web dev

# Run the phone app over HTTPS so a real phone can use the camera.
web-phone:
    bun run --cwd apps/web dev:phone

# Serve the MCP tools and skill over stdio.
mcp project="data/projects/alpha":
    bun apps/cli/src/main.ts mcp --project "{{project}}"

# --- command line ------------------------------------------------------

# Check photos against the project records (paths may contain spaces).
verify project +photos:
    #!/usr/bin/env bash
    set -euo pipefail
    bun apps/cli/src/main.ts verify --project "$1" -- "${@:2}"

# Same, with the location the unit was found at.
verify-at project location +photos:
    #!/usr/bin/env bash
    set -euo pipefail
    bun apps/cli/src/main.ts verify --project "$1" --location "$2" -- "${@:3}"

# Turn a spoken site note into cited claims and proposed updates.
note project audio:
    bun apps/cli/src/main.ts note "{{audio}}" --project "{{project}}"

# List open items (flagged or needing a human), oldest first.
status project="data/projects/alpha":
    bun apps/cli/src/main.ts status --project "{{project}}"

# --- quality -----------------------------------------------------------

# Run the unit tests.
test:
    bun test

# Type-check every workspace.
types:
    bunx tsc -b

# Lint, format (rewrites files) and check for unused code.
check:
    bunx oxlint && bunx oxfmt --write . && bunx knip

# What CI runs: read-only lint, format and unused-code checks.
check-ci:
    bunx oxlint --deny-warnings && bunx oxfmt --check . && bunx knip

# The full CI gate locally.
ci: check-ci types test
    just validate-data data/fixtures/mini
    just validate-eval
    just validate-eval eval/fixtures data/fixtures
    just eval-fake
    @if [ -d data/projects/alpha ]; then just validate-data data/projects/alpha; fi

# --- data --------------------------------------------------------------

# Validate one project folder against the schemas.
validate-data dir:
    bun packages/core/scripts/validate-data.ts "{{dir}}"

# Validate a labelled eval set and the projects its scenarios name.
validate-eval set="eval" projects="data/projects":
    bun packages/core/scripts/validate-eval.ts "{{set}}" "{{projects}}"

# Strip EXIF from every photo in a folder (default: the eval photos).
strip-exif dir="eval/photos":
    bun packages/core/scripts/strip-exif.ts "{{dir}}"

# --- eval --------------------------------------------------------------

# Score the live models on the labelled set and write EVAL_REPORT.md.
eval set="eval" projects="data/projects" out="eval/out":
    bun apps/cli/src/main.ts eval --set "{{set}}" --projects "{{projects}}" --out "{{out}}"

# Score the scripted fake models (no keys, no cost).
eval-fake set="eval/fixtures" projects="data/fixtures" out="eval/out":
    bun apps/cli/src/main.ts eval --set "{{set}}" --projects "{{projects}}" --fake --out "{{out}}"

# --- build -------------------------------------------------------------

# Build the phone app for production.
build:
    bun run --cwd apps/web build

# Preview the production build on :4173.
preview:
    bun run --cwd apps/web preview

# Build the container image used for deployment.
image:
    docker build -t bankai .
