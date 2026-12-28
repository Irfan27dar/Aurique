"""Makes every site picture from assets-src. usage: python images.py <scratch dir with pumpf/ mask/ shop/ vid/>"""
import sys, subprocess
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageFilter
S=sys.argv[1]; A="assets-src/"; O="public/images/"; FF="/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg"
def save(im,n,w=None,q=84):
    if w and im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+n+".webp",quality=q,method=5)
for n in ["hero-pump","hero-reviews","hero-duo","hero-mums","hero-approved","hero-delivery"]: save(Image.open(A+n+".png").convert("RGB"),n,2400)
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
# founder on soft rose
im,m=subject("founder",(1.05,1.05,1.05)); h,w=im.shape[:2]; bg=grad(w,h,[(0,(225,189,181)),(1,(244,237,235))])
save(Image.fromarray(np.clip(comp(bg,im,m,0,0),0,255).astype(np.uint8)).crop((round(w*.2),round(h*.2),round(w*.2)+round(h*.8),h)),"founder",1100)
# pump loop: square 900, half speed there, ends on a hold, then a short dissolve to the start (never reversed: cream must not go back in)
N=range(4,46)
def frame(i):
    # no cut-out: the real grey wall is recoloured, so the real hand edges stay
    im=np.asarray(Image.open(f"{S}/pumpf/{i:03d}.png").convert("RGB").crop((333,0,1413,1080)).resize((900,900),Image.LANCZOS)).astype(np.float32)
    mk=Image.open(f"{S}/mask/{i:03d}.png").convert("L").crop((333,0,1413,1080)).resize((900,900))
    far=1-np.asarray(mk.filter(ImageFilter.MaxFilter(15))).astype(np.float32)[...,None]/255
    yy,xx=np.mgrid[0:900,0:900]/900; P=np.stack([np.ones_like(xx),xx,yy,xx*yy,xx*xx,yy*yy],-1).astype(np.float32)
    sel=np.zeros((900,900),bool); sel[::9,::9]=True; sel&=far[...,0]>.99                    # fit the wall's light, ignoring the hands
    wall=P@np.linalg.lstsq(P[sel],im[sel],rcond=None)[0]
    tint=im/np.maximum(wall,60)*grad(900,900,[(0,(200,216,210)),(1,(176,199,191))])
    hand=np.clip(im/255*np.array(LIFT),0,1); hand=(1-(1-hand)**1.18)*255
    m=np.asarray(mk.filter(ImageFilter.GaussianBlur(3))).astype(np.float32)[...,None]/255; m=np.clip((m-.5)/.5,0,1)
    return np.clip(tint*(1-m)+hand*m,0,255).astype(np.uint8)
with ThreadPoolExecutor(6) as ex: fr=list(ex.map(frame,N))
if "--test" in sys.argv: Image.fromarray(np.hstack([fr[0],fr[18],fr[41]])).save(S+"/pt.png"); sys.exit()
p=subprocess.Popen([FF,"-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","900x900","-r","18","-i","-","-an","-c:v","libx264","-crf","21","-pix_fmt","yuv420p","-movflags","+faststart","public/video/press.mp4"],stdin=subprocess.PIPE)
for f in fr+[fr[-1]]*12: p.stdin.write(f.tobytes())
for i in range(1,11): p.stdin.write((fr[-1]*(1-i/11)+fr[0]*(i/11)).astype(np.uint8).tobytes())
p.stdin.close(); p.wait(); Image.fromarray(fr[18]).save("public/video/press.webp",quality=82)
