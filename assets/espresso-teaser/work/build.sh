#!/bin/bash
# Builds kafei-espresso-teaser.mp4 (1080x1920, 30 fps, 20 s) from the 5 HD stills, the end card layers and music.py.
set -e
cd "$(dirname "$0")"
HD=../hd; F=30
python3 music.py music.wav

# Normalise each still to 9:16 (drops the thin green line at the bottom) at 3x size for smooth moves
for n in 1-steam 2-wdt 3-button 4-pour 5-reveal; do
  ffmpeg -v error -y -i $HD/$n.jpg -vf "crop=1436:2553:1:0,scale=3240:5760:flags=lanczos" -q:v 2 big-$n.jpg
done

E='(on/(N-1))*(on/(N-1))*(3-2*(on/(N-1)))'   # smoothstep 0..1
zp() { # name frames zoom_expr fx_expr fy_expr fadein fadeout
  local N=$2; local P=${E//N/$N}
  local Z=${3//P/$P} X=${4//P/$P} Y=${5//P/$P}; local D=$(echo "$N/$F" | bc -l)
  ffmpeg -v error -y -i big-$1.jpg -vf "zoompan=z='$Z':x='max(0,min(iw-iw/zoom,iw*($X)-iw/zoom/2))':y='max(0,min(ih-ih/zoom,ih*($Y)-ih/zoom/2))':d=$N:s=1080x1920:fps=$F,fade=in:st=0:d=$6,fade=out:st=$(echo "$D-$7" | bc -l):d=$7,format=yuv420p" -c:v libx264 -crf 16 -preset medium c-$1.mp4
}
zp 1-steam   120 "1+0.14*P"  "0.38"           "0.42"        1.0 0.25
zp 2-wdt      80 "1.06+0.14*P" "0.30-0.06*P"  "0.58"        0.2 0.2
zp 3-button   80 "1+0.16*P"  "0.52"           "0.44"        0.2 0.2
zp 4-pour     80 "1.32"      "0.5"            "0.30+0.40*P" 0.2 0.2
zp 5-reveal  120 "1.24-0.24*P" "0.5"          "0.45"        0.3 0.6

# Light sweep across the reveal: a warm soft band moving left to right
ffmpeg -v error -y -f lavfi -i "color=c=0xFFD9A0:s=600x1920:d=1,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='70*exp(-pow((X-300)/120,2))'" -frames:v 1 band.png
ffmpeg -v error -y -i c-5-reveal.mp4 -loop 1 -i band.png -filter_complex "[1]rotate=0.18:c=none:ow=rotw(0.18):oh=roth(0.18)[b];[0][b]overlay=x='-700+1900*(t-0.5)/2.6':y=-100:enable='between(t,0.5,3.1)':shortest=1,format=yuv420p" -c:v libx264 -crf 16 -preset medium c-5-reveal-sweep.mp4

# End card: ink background, logo, then "Coming soon / قريباً", then the address
ffmpeg -v error -y -f lavfi -i "color=c=0x1D1209:s=1080x1920:r=$F:d=4" -loop 1 -i L1.png -loop 1 -i L2.png -loop 1 -i L3.png -filter_complex "\
[1]format=rgba,fade=in:st=0.25:d=0.6:alpha=1[a];[2]format=rgba,fade=in:st=0.9:d=0.6:alpha=1[b];[3]format=rgba,fade=in:st=1.6:d=0.5:alpha=1[c];\
[0][a]overlay=shortest=1[x];[x][b]overlay=shortest=1[y];[y][c]overlay=shortest=1,trim=duration=4,format=yuv420p" -c:v libx264 -crf 16 -preset medium c-6-end.mp4

printf "file '%s'\n" c-1-steam.mp4 c-2-wdt.mp4 c-3-button.mp4 c-4-pour.mp4 c-5-reveal-sweep.mp4 c-6-end.mp4 > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy video.mp4

# Poster: the settled end card, baked in as frame 0 (replaces it, so length and sync stay the same)
ffmpeg -v error -y -ss 19.5 -i video.mp4 -frames:v 1 -q:v 2 ../kafei-espresso-teaser.jpg
ffmpeg -v error -y -i video.mp4 -loop 1 -i ../kafei-espresso-teaser.jpg -i music.wav -filter_complex "[1]scale=1080:1920,format=yuv420p[p];[0][p]overlay=enable='eq(n,0)':shortest=1,format=yuv420p" -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ../kafei-espresso-teaser.mp4
echo done
