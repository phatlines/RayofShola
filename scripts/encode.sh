#!/usr/bin/env bash
# Encode one vertical clip into the web preview set.
# Usage: scripts/encode.sh media/source/<clip>.mov <slug>
# Writes public/media/reels/<slug>.{mp4,webm,jpg}: 720x1280, muted, aiming for ≤2.5 MB each.
set -euo pipefail

in="${1:?input clip}"
slug="${2:?slug}"
out="public/media/reels"
mkdir -p "$out"

# Crop/scale to 9:16 at 720x1280, keep it short enough for a looping preview.
vf="scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=30"

ffmpeg -y -i "$in" -t 15 -vf "$vf" -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p \
  -movflags +faststart "$out/$slug.mp4"

ffmpeg -y -i "$in" -t 15 -vf "$vf" -an -c:v libvpx-vp9 -crf 36 -b:v 0 -row-mt 1 \
  "$out/$slug.webm"

ffmpeg -y -ss 1 -i "$in" -frames:v 1 -vf "$vf" -q:v 4 "$out/$slug.jpg"

ls -lh "$out/$slug".*
