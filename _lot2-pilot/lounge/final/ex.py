import cv2,numpy as np
for m in('day','blue'):
    P=cv2.imread(f'tour_{m}.png'); W=P.shape[1]; h=W//2; pad=8
    Q=np.concatenate([P[:,-pad:],P,P[:,:pad]],1)
    for k in(0,1):
        im=Q[:,k*h:k*h+h+2*pad]
        # largeur 4096 max : compatible avec tous les iPhone
        cv2.imwrite(f'tour_{m}_{k+1}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,84]); print(m,k,im.shape)
    for n,c in(('j_entree',-5),('j_piscine',None)): pass
    def crop(lon,w=900):
        x=int((lon+180)/360*W); R=np.roll(P,W//2-x,1); return R[:,W//2-w//2:W//2+w//2]
    cv2.imwrite(f'j_{m}.jpg',cv2.resize(np.concatenate([crop(175),crop(-3)],1),(1500,1680),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,76])
