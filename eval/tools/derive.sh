#!/usr/bin/env bash
# derive.sh <finished-plate.jpg> <out-prefix>: the angled and hard shots of one plate,
# made the same way every time so the hard set's difficulty is controlled, not luck.
#   <prefix>-plate-angle.jpg  perspective tilt, about 25 degrees
#   <prefix>-plate-hard.jpg   glare hot spot over the right half plus a little blur
set -euo pipefail
[[ $# -eq 2 ]] || { echo "usage: derive.sh <plate.jpg> <out-prefix>" >&2; exit 2; }
in="$1"; out="$2"
read -r w h < <(magick identify -format '%w %h\n' "$in")
magick "$in" -virtual-pixel mirror -distort Perspective \
  "0,0 $((w/12)),$((h/5))  $w,0 $w,0  $w,$h $w,$h  0,$h $((w/12)),$((h*4/5))" -rotate 4 -gravity center -crop 74%x74%+0+0 +repage \
  -strip -quality 85 "${out}-plate-angle.jpg"
magick "$in" \( -size "${w}x${h}" radial-gradient:white-black -roll "+$((w/5))-$((h/10))" \
  -evaluate pow 1.2 \) -compose screen -composite -motion-blur 0x6+15 -blur 0x1.2 \
  -strip -quality 80 "${out}-plate-hard.jpg"
