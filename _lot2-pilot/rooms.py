import json,math,subprocess,sys,os,numpy as np,cv2
# rooms.py taille nom x y z [nom x y z ...]
S=int(sys.argv[1]);a=sys.argv[2:];R=[(a[i],[float(v) for v in a[i+1:i+4]]) for i in range(0,len(a),4)]
V=[];T=math.tan(math.radians(40));K=math.tan(math.radians(60))
for n,e in R:
    for d in range(0,360,30):V.append(dict(name=f'{n}_{d:03d}',eye=e,yaw=math.radians(d),pitch=0,ly=T))
    for c,p in(('up',1),('down',-1)):V.append(dict(name=f'{n}_{c}',eye=e,yaw=0,pitch=p*math.pi/2,ly=K))
json.dump(V,open('/tmp/rv.json','w'));subprocess.run(['python3','rend.py',str(S),str(S),'/tmp/rv.json'],check=True,stdout=subprocess.DEVNULL)
def cyl(n,lon0,span,W,H):
    F=[cv2.imread(f'frames/{n}_{d:03d}.png') for d in range(0,360,30)];r=W/span;s=F[0].shape[0];o=np.zeros((H,W,3),np.uint8)
    lon=lon0+(np.arange(W)+.5)/r;h=((H/2-np.arange(H)-.5)/r)[:,None];k=np.round(lon/math.radians(30)).astype(int);al=lon-k*math.radians(30);k%=12
    for i in range(12):
        c=np.where(k==i)[0]
        if len(c)==0:continue
        u=np.repeat(np.tan(al[c])[None],H,0);v=h/np.cos(al[c])[None]
        o[:,c]=cv2.remap(F[i],((u/T*.5+.5)*s-.5).astype(np.float32),((.5-v/T*.5)*s-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    return o
if __name__=='__main__':
    L=[]
    for n,e in R:
        p=cyl(n,-math.pi,2*math.pi,1600,400);vo=float((p.max(2)<12).mean());c=p.copy();cv2.putText(c,f'{n} {e} vide {vo:.1%}',(12,30),0,.8,(0,0,255),2);L.append(c);print(n,e,f'{vo:.1%}')
    cv2.imwrite('/tmp/rooms.jpg',np.vstack(L),[1,85])
