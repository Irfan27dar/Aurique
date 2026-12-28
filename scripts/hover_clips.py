"""Hover clips for the product cards: crop to the card shape, close the loop, and save frame one as the still photo.
usage: python hover_clips.py <hydra|night|duo>   (reads assets-src/clips/<name>.mp4)"""
import subprocess, sys, numpy as np
from PIL import Image
k=sys.argv[1]; W,H=1248,1664; w,h=1216,1520; OUT=(960,1200)
# window top, frames kept, and how far the end pose sits from the start pose (x, y, scale)
TOP,KEEP,END={"hydra":(84,90,(-5.5,-24,.993)),"night":(66,97,(0,0,1)),"duo":(52,90,(0,0,1))}[k]
raw=subprocess.run(["ffmpeg","-v","error","-i",f"assets-src/clips/{k}.mp4","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True,check=True).stdout
F=np.frombuffer(raw,np.uint8).reshape(-1,H,W,3)[:KEEP]; n=len(F)
def view(i,size):
    t=i/(n-1); t=t*t*(3-2*t); x,y,s=END[0]*t,END[1]*t,1+(END[2]-1)*t
    cx,cy=W/2+x,TOP+h/2+y
    return Image.fromarray(F[i]).resize(size,Image.LANCZOS,box=(cx-w*s/2,cy-h*s/2,cx+w*s/2,cy+h*s/2))
view(0,(w,h)).save(f"public/images/card-{k}.webp",quality=90,method=5)
first=np.asarray(view(0,OUT),np.float32); B=8
p=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","%dx%d"%OUT,"-r","24","-i","-","-an","-c:v","libx264","-preset","slow","-crf","20","-pix_fmt","yuv420p",
  "-vf","scale=out_color_matrix=bt709:out_range=tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-movflags","+faststart",f"public/video/card-{k}.mp4"],stdin=subprocess.PIPE)
for i in range(n):
    o=np.asarray(view(i,OUT),np.float32); b=max(0,(i-(n-1-B))/B)   # ease the last frames into frame one
    p.stdin.write((o*(1-b)+first*b).round().astype(np.uint8).tobytes())
p.stdin.close(); assert p.wait()==0
