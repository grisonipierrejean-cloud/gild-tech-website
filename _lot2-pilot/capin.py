import numpy as np, cv2,sys
D='/home/claude/gild-tech-website/_lot2-pilot/';T=np.tan(np.radians(60));N=2048;g=(np.arange(N)+.5)/N*2-1;u,v=np.meshgrid(g*T,-g*T);n=112
def go(r,c):
    raw=cv2.resize(cv2.imread(f'{D}{r}/cap_{c}_raw.png'),(N,N));R_,U,F=([1,0,0],[0,-1,0],[0,0,1]) if c=='up' else ([1,0,0],[0,1,0],[0,0,-1])
    x,y,z=[u*R_[i]+v*U[i]+F[i] for i in range(3)];lon=np.arctan2(x,y);h=z/np.hypot(x,y);k=(np.abs(h)<.765)[...,None];O=[]
    for m in('blue','day'):
        P=cv2.imread(f'master_{r}_{m}.webp');W=P.shape[1];rad=W/2/np.pi;P=np.concatenate([P,P[:,:4]],1)
        ring=cv2.remap(P,(((lon/2/np.pi+.5)*W-.5)%W).astype(np.float32),(1008-h*rad-.5).astype(np.float32),cv2.INTER_LINEAR)
        f=lambda i:cv2.resize(i.astype(np.float32),(n,n),interpolation=cv2.INTER_AREA).reshape(-1,3)
        rs,ps=f(raw),f(ring);km=cv2.resize(k[...,0].astype(np.float32),(n,n),interpolation=cv2.INTER_AREA).ravel()>.99;yy,xx=np.mgrid[0:n,0:n];pt=np.stack([xx.ravel(),yy.ravel()],1).astype(np.float32);I=np.where(km)[0]
        lr=np.log((ps[I]+2)/(rs[I]+2));q=np.zeros((n*n,3),np.float32)
        for c0 in range(0,n*n,800):
            J=slice(c0,c0+800);d=((pt[J][:,None]-pt[I][None])**2).sum(2);e=((rs[J][:,None]-rs[I][None])**2).sum(2);w=np.exp(-d/(2*20**2))*np.exp(-e/(2*9**2))+1e-7*np.exp(-d/(2*32**2));q[J]=np.exp(w@lr/w.sum(1)[:,None])
        # gain applique par matiere : recherche par couleur brute a pleine definition
        q=cv2.resize(q.reshape(n,n,3),(N,N),interpolation=cv2.INTER_LINEAR);o=np.where(k,ring,np.clip((raw.astype(np.float32)+2)*np.clip(q,.02,1.9)-2,0,255)).astype(np.uint8)
        cv2.imwrite(f'{D}{r}/capin_{c}_{m}.png',o);O.append(cv2.resize(o,(480,480),interpolation=cv2.INTER_AREA))
    return O
L=[]
for r in('deck','master'):
    for c in('up','down'):L+=go(r,c)
cv2.imwrite('/tmp/capin.jpg',np.vstack([np.hstack(L[:4]),np.hstack(L[4:])]),[1,82])
