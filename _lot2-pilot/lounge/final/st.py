import sys,numpy as np,cv2
mode=sys.argv[1]; W,H=4704,2016; PPD=W/210
def edges(i):
    g=cv2.GaussianBlur(cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),3)
    m=np.hypot(cv2.Sobel(g,cv2.CV_32F,1,0),cv2.Sobel(g,cv2.CV_32F,0,1)); return np.clip(m/np.percentile(m,97),0,1)
def reg(raw,gen):
    a,b=[cv2.resize(edges(x),(W//2,H//2),interpolation=cv2.INTER_AREA) for x in (raw,gen)]
    P=[];Q=[];n=160; w=cv2.createHanningWindow((n,n),cv2.CV_32F)
    for y in range(0,H//2-n,80):
        for x in range(0,W//2-n,80):
            A=a[y:y+n,x:x+n];B=b[y:y+n,x:x+n]
            if A.mean()<.06 or B.mean()<.03: continue
            (dx,dy),r=cv2.phaseCorrelate(A,B,w)
            if r>.12 and abs(dx)<45 and abs(dy)<45: P.append((2*(x+n/2),2*(y+n/2)));Q.append((2*(x+n/2+dx),2*(y+n/2+dy)))
    P=np.float32(P);Q=np.float32(Q)
    M,inl=cv2.estimateAffine2D(P,Q,ransacReprojThreshold=8)
    res=np.hypot(*((P@M[:,:2].T+M[:,2]-Q).T)); print('pts',len(P),'inliers',int(inl.sum()),'M',np.round(M,4).tolist(),'residu median px',round(float(np.median(res)),1),'p90',round(float(np.percentile(res,90)),1))
    return cv2.warpAffine(gen,M.astype(np.float32),(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
A=reg(cv2.imread('rawA.png'),cv2.imread(f'{mode}_A.png')); B=reg(cv2.imread('rawB.png'),cv2.imread(f'{mode}_B.png'))
T=int(round(360*PPD)); ov=int(round(30*PPD)) # A:162..372  B:342..552
def lab_gain(l,r):
    # ecart de lumiere basse frequence dans le recouvrement, reparti moitie/moitie
    d=cv2.GaussianBlur(r.astype(np.float32)-l.astype(np.float32),(0,0),60); return d/2
def join(l,r):
    # alignement local fin r->l puis couture de moindre difference + fusion multibande
    fl=cv2.calcOpticalFlowFarneback(cv2.cvtColor(l,cv2.COLOR_BGR2GRAY),cv2.cvtColor(r,cv2.COLOR_BGR2GRAY),None,.5,5,61,4,7,1.5,0); fl=cv2.GaussianBlur(fl,(0,0),25); fl=np.clip(fl,-25,25)
    h,w=l.shape[:2]; gx,gy=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32)); ramp=(1-gx/w)[...,None]
    r2=cv2.remap(r,gx+(fl*ramp)[...,0],gy+(fl*ramp)[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    d=lab_gain(l,r2); t=(gx/w)[...,None]
    L=np.clip(l+d*t*2*1.0*.5*2*.5,0,255).astype(np.float32); R=np.clip(r2-d*(1-t),0,255).astype(np.float32)
    c=cv2.GaussianBlur(np.abs(L-R).sum(2),(0,0),2); c+=np.linspace(-1,1,w)[None]**6*200
    D=c.copy()
    for y in range(1,h):
        p=D[y-1]; D[y]+=np.minimum(p,np.minimum(np.r_[1e9,p[:-1]],np.r_[p[1:],1e9]))
    s=np.zeros(h,int); s[-1]=D[-1].argmin()
    for y in range(h-2,-1,-1):
        a=max(0,s[y+1]-1); s[y]=a+D[y,a:s[y+1]+2].argmin()
    m=(np.arange(w)[None]<s[:,None]).astype(np.float32); print('couture x moy',s.mean(),'diff moyenne sur couture',round(float(np.mean([np.abs(L-R).mean(2)[y,s[y]] for y in range(h)])),1))
    lp=[];g1,g2,gm=L,R,m; lev=5; out=None; st=[]
    for i in range(lev):
        n1,n2,nm=cv2.pyrDown(g1),cv2.pyrDown(g2),cv2.pyrDown(gm); sz=(g1.shape[1],g1.shape[0])
        st.append(((g1-cv2.pyrUp(n1,dstsize=sz))*gm[...,None]+(g2-cv2.pyrUp(n2,dstsize=sz))*(1-gm[...,None]))); g1,g2,gm=n1,n2,nm
    out=g1*gm[...,None]+g2*(1-gm[...,None])
    for l_ in reversed(st): out=cv2.pyrUp(out,dstsize=(l_.shape[1],l_.shape[0]))+l_
    return np.clip(out,0,255).astype(np.uint8)
j1=join(A[:,-ov:],B[:,:ov]); j2=join(B[:,-ov:],A[:,:ov])
P=np.concatenate([j1,B[:,ov:-ov],j2,A[:,ov:-ov]],1); P=cv2.resize(P,(T,H)) if P.shape[1]!=T else P
# origine : lon -18. on recale pour que la colonne 0 = lon -180
P=np.roll(P,int(round((-18+180)*PPD)),1); cv2.imwrite(f'tour_{mode}.png',P); print(P.shape)
