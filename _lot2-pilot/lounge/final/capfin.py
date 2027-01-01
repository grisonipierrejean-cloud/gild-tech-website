# recale la calotte habillee sur l'anneau, garde l'anneau d'origine, fond le centre
import numpy as np,cv2,sys
T=np.tan(np.radians(60))
def fin(inp,gen,out,S=2048):
    a=cv2.imread(inp);N=a.shape[0];b=cv2.resize(cv2.imread(gen),(N,N),interpolation=cv2.INTER_AREA)
    g=(np.arange(N)+.5)/N*2-1;u,v=np.meshgrid(g*T,g*T);h=1/np.hypot(u,v)
    ring=(h<.755)&(h>.52)
    f=lambda i:cv2.GaussianBlur(cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),2)
    ed=lambda i:cv2.normalize(cv2.magnitude(cv2.Sobel(f(i),cv2.CV_32F,1,0),cv2.Sobel(f(i),cv2.CV_32F,0,1)),None,0,1,cv2.NORM_MINMAX)**.5
    M=np.eye(2,3,dtype=np.float32);k=.5;A=cv2.resize(ed(a),None,fx=k,fy=k);B=cv2.resize(ed(b),None,fx=k,fy=k)
    cc,M=cv2.findTransformECC(A,B,M,cv2.MOTION_AFFINE,(3,200,1e-6),None,5);M[:,2]/=k
    b=cv2.warpAffine(b,M,(N,N),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    r=ring.astype(np.float32)[...,None];lo=lambda i:cv2.GaussianBlur(cv2.resize(i.astype(np.float32)*r,(256,256),interpolation=cv2.INTER_AREA),(0,0),12)
    w=cv2.GaussianBlur(cv2.resize(r[...,0],(256,256),interpolation=cv2.INTER_AREA),(0,0),12)[...,None]
    d=(lo(a)-lo(b))/(w+.02);d=cv2.resize(d,(N,N),interpolation=cv2.INTER_CUBIC)
    c=np.clip(b+d,0,255);m=np.clip((h-.66)/(.755-.66),0,1);m=(m*m*(3-2*m))[...,None]
    o=np.clip(a*(1-m)+c*m,0,255).astype(np.uint8);cv2.imwrite(out,o)
    e=np.abs(a.astype(np.float32)-c).mean(2)[ring].mean();print(out,'ecc',round(cc,3),'M',np.round(M,4).tolist(),'ecart anneau',round(float(e),1))
if __name__=='__main__':fin(*sys.argv[1:4])
