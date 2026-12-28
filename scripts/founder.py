"""Founder picture: real photo, no cut-out. The white studio wall is tinted, so real hair and coat edges stay.
usage: python founder.py <photo.jpg> <mask tool> <scratch dir>"""
import sys, subprocess, numpy as np
from PIL import Image, ImageFilter
src,tool,S=sys.argv[1:4]; N=1950
Image.open(src).convert("RGB").crop((1120,1500,1120+N,1500+N)).save(S+"/fcrop.png")
subprocess.run([tool,S+"/fm",S+"/fcrop.png"],check=True)
im=np.asarray(Image.open(S+"/fcrop.png")).astype(np.float32); mk=Image.open(S+"/fm/fcrop.png").convert("L").resize((N,N))
far=np.asarray(mk.resize((N//4,N//4)).filter(ImageFilter.MaxFilter(31)).resize((N,N)))<3
y,x=np.mgrid[0:N,0:N].astype(np.float32)/N; P=np.stack([np.ones_like(x),x,y,x*y,x*x,y*y],-1)
sel=np.zeros((N,N),bool); sel[::15,::15]=True; sel&=far
wall=P@np.linalg.lstsq(P[sel],im[sel],rcond=None)[0].astype(np.float32)
t=np.clip(x*.65+y*.35,0,1)[...,None]; bg=np.array((229,199,191),np.float32)*(1-t)+np.array((244,237,235),np.float32)*t
ratio=np.clip(im/wall,0,1.0); ratio=np.where(ratio>.965,1,ratio/.965)
tint=ratio*bg
m=np.asarray(mk.filter(ImageFilter.GaussianBlur(5))).astype(np.float32)[...,None]/255; m=np.clip((m-.55)/.43,0,1)
hand=np.clip(im*1.03,0,255)
o=Image.fromarray(np.clip(tint*(1-m)+hand*m,0,255).astype(np.uint8)).resize((1500,1500),Image.LANCZOS)
sh=o.filter(ImageFilter.UnsharpMask(1.1,55,2)); jar=o.filter(ImageFilter.UnsharpMask(2.0,120,1))   # jars moved a little in the shot, so they get more
j=Image.new("L",(1500,1500),0)
for b in eval(sys.argv[4]) if len(sys.argv)>4 else []: j.paste(255,b)
o=Image.composite(jar,sh,j.filter(ImageFilter.GaussianBlur(18)))
o.save(S+"/founder_new.png"); o.save("public/images/founder.webp",quality=88,method=5)
