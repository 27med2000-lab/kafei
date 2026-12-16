import subprocess, sys
U="/root/.claude/uploads/2891cb27-8b8a-5f4b-816c-59f67fa22757/"
clips=[("25995fbf-IMG_9141.mp4",1.0,12.85),("3f916c83-IMG_9142.mp4",0.5,35.5),("c6d28350-IMG_9143.mp4",0.0,16.0),
       ("267cf3f4-IMG_9144.mp4",0.0,30.85),("883588dc-IMG_9145.mov",0.0,9.85),("2801667b-IMG_9147.mp4",0.0,18.85),("e124ddea-IMG_9148.mov",0.0,2.55)]
X=0.8; TARGET=120.0
lens=[b-a for _,a,b in clips]; total=sum(lens)-X*(len(clips)-1)
# stretch/trim the first clip's start so total == TARGET exactly
diff=TARGET-total; f,a,b=clips[0]; clips[0]=(f,max(0,a-diff),b); lens=[b-a for _,a,b in clips]
total=sum(lens)-X*(len(clips)-1); print("total",round(total,3),file=sys.stderr)
mode=sys.argv[2]; audio = mode=="audio"; out=sys.argv[1]
args=["ffmpeg","-v","error","-y"]
for f,_,_ in clips: args+=["-i",U+f]
fc=[]
for i,(f,a,b) in enumerate(clips):
    fc.append(f"[{i}:v:0]trim={a}:{b},setpts=PTS-STARTPTS,scale=3840:2160:flags=lanczos,fps=24,setsar=1,format=yuv420p[v{i}]")
    if audio: fc.append(f"[{i}:a:0]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a{i}]")
off=0; pv="v0"; pa="a0"
for i in range(1,len(clips)):
    off+=lens[i-1]-X
    fc.append(f"[{pv}][v{i}]xfade=transition=fade:duration={X}:offset={off:.4f}[vx{i}]"); pv=f"vx{i}"
    if audio: fc.append(f"[{pa}][a{i}]acrossfade=d={X}:c1=tri:c2=tri[ax{i}]"); pa=f"ax{i}"
fc.append(f"[{pv}]fade=t=in:st=0:d=0.6,fade=t=out:st={TARGET-1.2}:d=1.2[vout]")
if audio: fc.append(f"[{pa}]highpass=f=70,dynaudnorm=f=400:g=21:m=6,afade=t=in:d=0.5,afade=t=out:st={TARGET-1.2}:d=1.2,loudnorm=I=-16:TP=-1.5:LRA=11[aout]")
if audio:
    fc=[x for x in fc if not x.startswith("[") or "a" in x.split("]")[0] and not x.startswith("[v") and "xfade" not in x and "scale=" not in x and "[vout]" not in x]
    args+=["-filter_complex",";".join(fc),"-map","[aout]","-c:a","aac","-b:a","256k","-ar","48000","-t",str(TARGET),out]
else:
    args+=["-filter_complex",";".join(fc),"-map","[vout]","-c:v","libx264","-preset","medium","-crf","18","-profile:v","high","-level","5.1","-pix_fmt","yuv420p","-movflags","+faststart","-t",str(TARGET),out]
subprocess.run(args,check=True)
