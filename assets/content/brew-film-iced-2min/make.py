import subprocess, sys
U="/root/.claude/uploads/2891cb27-8b8a-5f4b-816c-59f67fa22757/"
clips=[("d5ce0682-IMG_9127.mp4",0.0,19.5),("ffc3f058-IMG_9130.mp4",4.5,29.0),("742ede28-IMG_9133.mp4",1.0,10.0),
       ("2186c382-IMG_9134.mov",0.5,9.7),("90e0cf49-IMG_9136.mov",3.0,12.0),("d3987c96-IMG_9137.mp4",0.0,30.0),
       ("c1df494e-IMG_9139.mp4",0.0,12.0),("52050411-IMG_9140.mp4",0.0,12.6)]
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
    fc.append(f"[{i}:v:0]trim={a}:{b},setpts=PTS-STARTPTS,scale=2160:3840:flags=lanczos,fps=24,setsar=1,format=yuv420p[v{i}]")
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
