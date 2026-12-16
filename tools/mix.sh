#!/bin/sh
# usage: tools/mix.sh video.mp4 out.mp4  (levels every layer against the voice, see tools/level_mix.py)
python3 tools/level_mix.py public/vo.mp3 public/music.flac public/sfx.flac /tmp/mix_levelled.wav || exit 1
ffmpeg -v error -y -i "$1" -i /tmp/mix_levelled.wav -map 0:v -map 1:a -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$2"
