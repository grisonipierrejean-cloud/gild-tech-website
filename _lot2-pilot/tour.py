# 12 vues (80 deg, tous les 30 deg) -> cylindre 360 ; puis deux moities 21:9 de 210 deg
import numpy as np, math
from PIL import Image
F=[np.asarray(Image.open(f'frames/t{d:03d}.png').convert('RGB'),np.float32) for d in range(0,360,30)]
n=F[0].shape[0]; T=math.tan(math.radians(40))
def cyl(lon0,span,W,H):
    R=W/span; out=np.zeros((H,W,3),np.float32)
    lon=lon0+(np.arange(W)+.5)/R; h=(H/2-np.arange(H)-.5)/R
    k=np.round(lon/math.radians(30)).astype(int); a=lon-k*math.radians(30); k%=12
    for i in range(12):
        c=np.where(k==i)[0]
        if not len(c): continue
        u=np.tan(a[c])[None,:].repeat(H,0); v=h[:,None]/np.cos(a[c])[None,:]
        x=np.clip((u/T*.5+.5)*n-.5,0,n-1.001); y=np.clip((.5-v/T*.5)*n-.5,0,n-1.001)
        x0=x.astype(int);y0=y.astype(int);fx=(x-x0)[...,None];fy=(y-y0)[...,None];I=F[i]
        out[:,c]=(I[y0,x0]*(1-fx)+I[y0,x0+1]*fx)*(1-fy)+(I[y0+1,x0]*(1-fx)+I[y0+1,x0+1]*fx)*fy
    return Image.fromarray(out.clip(0,255).astype('uint8'))
r=math.radians
if __name__=='__main__':
    W,H=4704,2016
    print('demi-champ vertical', math.degrees(math.atan(H/2/(W/r(210)))))
    D='/home/claude/gild-tech-website/_lot2-pilot/lounge/'
    # A = cote piscine/cuisine/table, B = cote salon ; recouvrement 15 deg a chaque jonction
    full=cyl(r(-180),r(360),4096,int(4096/(2*math.pi)*2*.785)); full.save(D+'tour360_raw.png'); print(full.size)
    full.resize((1600,int(1600*full.size[1]/full.size[0]))).save('/tmp/tour.jpg',quality=88)
