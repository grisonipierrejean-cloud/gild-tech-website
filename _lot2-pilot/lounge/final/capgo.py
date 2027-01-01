import cv2,numpy as np
from capfin import fin
for a,g in(('down_day','dd2'),('down_blue','db2'),('up_day','ud1'),('up_blue','ub2')):
    fin(f'cap_{a}.png',f'{g}.png',f'fin_{a}.png')
    if a[:2]=='up':
        o=cv2.imread(f'fin_{a}.png').astype(np.float32);N=o.shape[0]
        yy,xx=np.mgrid[0:N,0:N].astype(np.float32)
        for cx,cy in((634,562),(634,849)):
            R=27;d=np.hypot(xx-cx,yy-cy)
            sh=np.exp(-(np.hypot(xx-cx-7,yy-cy-5)/(R*1.25))**4)*.28; o*=(1-sh)[...,None]
            m=np.clip(R+.5-d,0,1)[...,None]; col=np.array([30,31,33] if 'day' in a else [20,24,32],np.float32); lit=(1+.45*np.clip((-(xx-cx)-(yy-cy))/R/1.6,-.6,1))[...,None]
            rim=np.exp(-((d-R+3)/2.2)**2)[...,None]*16
            o=o*(1-m)+(col*lit+rim)*m
        cv2.imwrite(f'fin_{a}.png',np.clip(o,0,255).astype(np.uint8))
