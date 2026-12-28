"""Makes every site picture from assets-src. usage: python images.py <scratch dir with pumpf/ mask/ shop/ vid/>"""
import sys, subprocess
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageFilter
S=sys.argv[1]; A="assets-src/"; O="public/images/"; FF="/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg"
def save(im,n,w=None,q=84):
    if w and im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+n+".webp",quality=q,method=5)
for n in ["hero-duo","hero-mums","hero-approved","hero-delivery"]: save(Image.open(A+n+".png").convert("RGB"),n,2400)
for n in ["card-hydra","card-night","card-duo"]: save(Image.open(A+n+".png").convert("RGB"),n,1000)
for n in ["why-retinal","why-hydrate","why-clean","why-uae"]: save(Image.open(A+n+".png").convert("RGB"),n,1200)
for n in ["model-routine","model-bundle","flowers"]:
    im=Image.open(A+n+".png"); save(im.crop(im.getchannel("A").point(lambda v:255*(v>12)).getbbox()),n,1200)
f=Image.open(A+"faces.png").convert("RGB"); c=2048//3
for i in range(9): save(f.crop((i%3*c+8,i//3*c+8,i%3*c+c-8,i//3*c+c-8)),f"face-{i}",160)
for n,s in {"shop-hydra-2":"H2","shop-hydra-3":"H7","shop-night-2":"R1","shop-night-3":"R5","shop-duo-2":"2_6f7ccf16-a1ca-4c16-a53f-0ebf43bfa49a"}.items():
    p=f"{S}/shop/{s}.png" if len(s)<4 else f"{S}/shop/home_{s}.png"; save(Image.open(p).convert("RGB"),n,1000)
for v in ["desk","heat","pump","english","flip","founder"]: Image.open(f"{S}/vid/{v}.png").save(f"public/video/{v}.webp",quality=80)

def grad(w,h,stops,ang=0.35):
    y,x=np.mgrid[0:h,0:w]; t=np.clip((x/w)*(1-ang)+(y/h)*ang,0,1); xs=[s[0] for s in stops]
    return np.stack([np.interp(t,xs,[s[1][k] for s in stops]) for k in range(3)],-1).astype(np.float32)
def subject(name,lift):
    im=np.asarray(Image.open(f"{S}/pumpf/{name}.png").convert("RGB")).astype(np.float32)/255
    m=Image.open(f"{S}/mask/{name}.png").convert("L").resize((im.shape[1],im.shape[0]))
    m=np.asarray(m.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.1))).astype(np.float32)/255
    im=np.clip(im*np.array(lift),0,1); im=1-(1-im)**1.18      # brighter, lifted shadows
    m[-5:]=m[-6]; m[:5]=m[5]                                  # no grey line at the frame edge
    return im,m[...,None]
def comp(bg,im,m,x,y):
    H,W=bg.shape[:2]; h,w=im.shape[:2]; x0,y0=max(x,0),max(y,0); x1,y1=min(x+w,W),min(y+h,H)
    s=(slice(y0-y,y1-y),slice(x0-x,x1-x)); d=(slice(y0,y1),slice(x0,x1))
    bg[d]=bg[d]*(1-m[s])+im[s]*255*m[s]; return bg
def rs(a,s): 
    h,w=a.shape[:2]; f=lambda c:np.asarray(Image.fromarray(c).resize((round(w*s),round(h*s)),Image.LANCZOS))
    return np.stack([f(a[...,k]) for k in range(a.shape[2])],-1)
LIFT=(1.13,1.14,1.17)
# pump hero, same 21:9 shape as the others
W,H=2688,1152; bg=grad(W,H,[(0,(196,213,207)),(.5,(183,203,196)),(1,(160,190,182))])
yy,xx=np.mgrid[0:H,0:W]; r=np.hypot(xx-1960,yy-590); disc=np.clip((470-r)/2,0,1)[...,None]; bg=bg*(1-disc)+np.array((244,237,235),np.float32)*disc
im,m=subject("024",LIFT); k=H/im.shape[0]*1.12; bg=comp(bg,rs(im,k),np.clip(rs(m,k),0,1),900,H-round(im.shape[0]*k))
save(Image.fromarray(np.clip(bg,0,255).astype(np.uint8)),"hero-pump",2400)
# founder on soft rose
im,m=subject("founder",(1.05,1.05,1.05)); h,w=im.shape[:2]; bg=grad(w,h,[(0,(225,189,181)),(1,(244,237,235))])
save(Image.fromarray(np.clip(comp(bg,im,m,0,0),0,255).astype(np.uint8)).crop((round(w*.2),round(h*.2),round(w*.2)+round(h*.8),h)),"founder",1100)
# pump loop: square 900, half speed there, ends on a hold, then a short dissolve to the start (never reversed: cream must not go back in)
N=range(4,46)
def frame(i):
    im,m=subject(f"{i:03d}",LIFT); bg=grad(900,900,[(0,(200,216,210)),(1,(176,199,191))]); k=900/1080
    return np.clip(comp(bg,rs(im,k),np.clip(rs(m,k),0,1),-300,0),0,255).astype(np.uint8)
with ThreadPoolExecutor(6) as ex: fr=list(ex.map(frame,N))
p=subprocess.Popen([FF,"-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","900x900","-r","18","-i","-","-an","-c:v","libx264","-crf","21","-pix_fmt","yuv420p","-movflags","+faststart","public/video/press.mp4"],stdin=subprocess.PIPE)
for f in fr+[fr[-1]]*12: p.stdin.write(f.tobytes())
for i in range(1,11): p.stdin.write((fr[-1]*(1-i/11)+fr[0]*(i/11)).astype(np.uint8).tobytes())
p.stdin.close(); p.wait(); Image.fromarray(fr[18]).save("public/video/press.webp",quality=82)
