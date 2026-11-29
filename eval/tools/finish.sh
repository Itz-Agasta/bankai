#!/usr/bin/env bash
# finish.sh <in> <out.jpg>: make a generated image look like a phone photo and drop every
# metadata block (including the generator's C2PA tag; provenance lives in PHOTO_CREDITS.md).
set -euo pipefail
[[ $# -eq 2 ]] || { echo "usage: finish.sh <in> <out.jpg>" >&2; exit 2; }
magick "$1" -resize '1600x1600>' -attenuate 0.3 +noise Gaussian -strip -quality 85 "$2"
