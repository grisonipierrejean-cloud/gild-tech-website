import sys,re,numpy as np,cv2,os
mode=sys.argv[1]; src=open('st.py').read().split("A=reg(")[0]; sys.argv=[sys.argv[0],mode]; exec(src)
if os.path.exists(f'{mode}_reg.npz') and len(sys.argv)<9: z=np.load(f'{mode}_reg.npz');A,B=z['A'],z['B']
else:
    A=reg(cv2.imread('rawA.png'),cv2.imread(f'{mode}_A.png'));B=reg(cv2.imread('rawB.png'),cv2.imread(f'{mode}_B.png'));np.savez(f'{mode}_reg.npz',A=A,B=B)
ov=672;T=8064
def smooth(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def join(l,r,sx,y0,y1,top_w,bot_w,name):
    h,w=l.shape[:2]; g=lambda i:cv2.GaussianBlur(cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),2)
    a,b=[cv2.Sobel(g(i),cv2.CV_32F,1,0) for i in (l,r)]; hw=130; n=220; Y=[];D=[]
    # position des lignes verticales : profil horizontal des contours, comparaison a +/-36 px
    for y in range(y0+30,y1-n-30,60):
        p=np.median(a[y:y+n,sx-hw:sx+hw],0); best=max((float(np.corrcoef(p,np.median(b[y:y+n,sx-hw+k:sx+hw+k],0))[0,1]),k) for k in range(-36,37))
        if best[0]>.5: Y.append(y+n/2);D.append((best[1],0))
    yy=np.arange(h,dtype=np.float32); Y=np.array(Y);D=np.array(D,float).reshape(-1,2); dyc=0.; med=np.median(D,0) if len(D) else np.zeros(2); ok=np.abs(D[:,0]-med[0])<7
    px=np.polyfit(Y[ok],D[ok,0],1) if ok.sum()>5 else np.array([0,med[0]])
    # decalage vertical : ligne haute du cadre, profil des colonnes voisines
    av,bv=[cv2.Sobel(g(i),cv2.CV_32F,0,1) for i in (l,r)]; q0,q1=max(40,y0-170),y0+170
    bb=max((float(np.corrcoef(np.median(av[q0:q1,sx-70:sx+70],1),np.median(bv[q0+k:q1+k,sx-70:sx+70],1))[0,1]),k) for k in range(-30,31)); dyc=float(bb[1]) if bb[0]>.5 else 0.
    print(name,'dx',med[0],'pente',round(px[0]*1000,2),'points',int(ok.sum()),'/',len(Y),'dy',dyc,'corr',round(bb[0],2))
    gx,gy=np.meshgrid(np.arange(w,dtype=np.float32),yy); k=1-smooth(sx+60,w,gx)
    r=cv2.remap(r,(gx+np.polyval(px,gy)*k).astype(np.float32),(gy+dyc*k).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32); l=l.astype(np.float32)
    # lumiere : ecart moyen par zone (haut / milieu / bas), reparti en rampe de part et d'autre
    cen=np.array([y0/2,(y0+y1)/2,(y1+h)/2]); ds=[]
    for p,q in((0,y0),(y0,y1),(y1,h)):
        d=(r[p:q,max(0,sx-160):sx+160]-l[p:q,max(0,sx-160):sx+160]).reshape(-1,3); ds.append(np.median(d,0))
    ds=np.array(ds); print('   ecart lumiere haut/milieu/bas',np.round(ds.mean(1),1))
    zt=1-smooth(y0-24,y0+24,yy); zb=smooth(y1-24,y1+24,yy); zm=1-zt-zb
    off=(zt[:,None]*ds[0]+zm[:,None]*ds[1]+zb[:,None]*ds[2])[:,None,:]
    L=l+off/2*smooth(0,sx,gx)[...,None]; Rr=r-off/2*(1-smooth(sx,w,gx))[...,None]
    wd=(zt*top_w+zb*bot_w+zm*5)[:,None]; m=1-smooth(sx-wd,sx+wd,gx); m=m[...,None]
    return np.clip(L*m+Rr*(1-m),0,255).astype(np.uint8)
j1=join(A[:,-ov:],B[:,:ov],448,420,1850,210,210,'baie'); j2=join(B[:,-ov:],A[:,:ov],int(sys.argv[2]) if len(sys.argv)>2 else 278,440,1510,26,120,'entree')
P=np.concatenate([j1,B[:,ov:-ov],j2,A[:,ov:-ov]],1); print(P.shape)
P=np.roll(P,int(round(162*PPD)),1); cv2.imwrite(f'tour_{mode}.png',P)
