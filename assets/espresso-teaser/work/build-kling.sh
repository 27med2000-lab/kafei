#!/bin/bash
# Teaser v2: the same timeline, music and end card as build.sh, with the Kling 3.0 Pro clips in place of the zooms.
# Run build.sh first (it makes music.wav and c-6-end.mp4).
set -e
cd "$(dirname "$0")"
K=../kling; F=30
cl() { # name start length fadein fadeout
  ffmpeg -v error -y -ss $2 -i $K/$1.mp4 -t $3 -vf "fps=$F,scale=1080:1920,fade=in:st=0:d=$4,fade=out:st=$(echo "$3-$5" | bc -l):d=$5,format=yuv420p" -an -c:v libx264 -crf 16 -preset medium k-$1.mp4
}
cl 1-steam  0.3 4.0   1.0 0.25
cl 2-wdt    0.0 2.667 0.2 0.2
cl 3-button 0.0 2.667 0.2 0.2
cl 4-pour   0.0 2.667 0.2 0.2
cl 5-reveal 0.0 4.0   0.3 0.6
printf "file '%s'\n" k-1-steam.mp4 k-2-wdt.mp4 k-3-button.mp4 k-4-pour.mp4 k-5-reveal.mp4 c-6-end.mp4 > list-k.txt
ffmpeg -v error -y -f concat -safe 0 -i list-k.txt -c copy video-k.mp4
ffmpeg -v error -y -i video-k.mp4 -loop 1 -i ../kafei-espresso-teaser.jpg -i music.wav -filter_complex "[1]scale=1080:1920,format=yuv420p[p];[0][p]overlay=enable='eq(n,0)':shortest=1,format=yuv420p" -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ../kafei-espresso-teaser-kling.mp4
echo done
