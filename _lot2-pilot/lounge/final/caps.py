# calottes : anneau = tour fini (photo), centre = rendu brut a habiller
import numpy as np, cv2, sys
N=2048;T=np.tan(np.radians(60));D='/home/claude/gild-tech-website/_lot2-pilot/lounge/'
g=(np.arange(N)+.5)/N*2-1; u,v=np.meshgrid(g*T,-g*T)
def dirs(c): 
    R,U,F=([1,0,0],[0,-1,0],[0,0,1]) if c=='up' else ([1,0,0],[0,1,0],[0,0,-1])
    return [u*R[i]+v*U[i]+F[i] for i in range(3)]
for m in('day','blue'):
    P=cv2.imread(f'/home/claude/pilote/pk/master_{m}.webp');W=P.shape[1];rad=W/2/np.pi
    P=np.concatenate([P,P[:,:4]],1)
    for c in('up','down'):
        x,y,z=dirs(c);lon=np.arctan2(x,y);h=z/np.hypot(x,y)
        px=((lon/2/np.pi+.5)*W-.5)%W;py=1008-h*rad-.5
        ring=cv2.remap(P,px.astype(np.float32),py.astype(np.float32),cv2.INTER_AREA if 0 else cv2.INTER_LINEAR)
        raw=cv2.imread(f'frames/cap_{c}.png')
        k=(np.abs(h)<.765)[...,None]
        # lumiere du centre calee sur l'anneau : rapport photo/brut lisse vers l'interieur
        kf=k[...,0].astype(np.float32); a=cv2.resize(ring.astype(np.float32)*k,(256,256),interpolation=cv2.INTER_AREA);b=cv2.resize(raw.astype(np.float32)*k,(256,256),interpolation=cv2.INTER_AREA)
        G=sum(cv2.GaussianBlur(a,(0,0),q)*w for q,w in((14,1),(40,.25)));H=sum(cv2.GaussianBlur(b,(0,0),q)*w for q,w in((14,1),(40,.25)))
        q=cv2.resize(np.clip(G/(H+1e-3),.25,1.6),(N,N),interpolation=cv2.INTER_CUBIC)
        o=np.where(k,ring,np.clip(raw*q,0,255)).astype(np.uint8); cv2.imwrite(D+f'cap_{c}_{m}.png',o)
        cv2.imwrite(f'/tmp/c_{c}_{m}.jpg',cv2.resize(o,(700,700),interpolation=cv2.INTER_AREA))
I=lambda c,m:cv2.imread(f'/tmp/c_{c}_{m}.jpg')
cv2.imwrite('/tmp/caps.jpg',np.vstack([np.hstack([I('up','day'),I('down','day')]),np.hstack([I('up','blue'),I('down','blue')])]))
