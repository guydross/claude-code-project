import cv2,numpy as np,glob
rd=lambda p:cv2.imdecode(np.fromfile(p,np.uint8),1)
A=np.stack([rd(p) for p in sorted(glob.glob('ads/[0-6]-*1080x1350.jpg'))]).astype(np.float32)
# background pixels are the same in every ad: keep where >=2 ads agree closely & look blue
med=np.zeros(A.shape[1:],np.float32); ok=np.zeros(A.shape[1:3],bool)
blue=(A[...,0]>=A[...,2]-2)&(A[...,2]<130)&(A[...,0]>A[...,2]+12)|((A.max(-1)<45)&(A[...,0]>=A[...,2]))
D=np.stack([np.abs(A-a).max(-1)<7 for a in A]) # n,n,h,w
cnt=(D&blue[None]).sum(1); best=cnt.argmax(0); mx=cnt.max(0)
med=np.take_along_axis(A,best[None,...,None],0)[0]
ok=mx>=3
H,W=ok.shape
ok[int(.03*H):int(.17*H),int(.55*W):int(.98*W)]&=False # logo + name, same in all ads
ok[1220:1312,40:1040]=False
# generous guard around everything not background
m=cv2.dilate((~ok).astype(np.uint8),np.ones((9,9)))
cv2.imwrite('w/mask.png',m*255); print('hole',m.mean())
# multiscale harmonic fill
def fill(im,m):
    h,w=m.shape
    if min(h,w)<8 or not m.any():
        im=im.copy()
        if m.any() and (m==0).any(): im[m>0]=im[m==0].mean(0)
        return im
    k=(m==0).astype(np.float32); s=(max(w//2,1),max(h//2,1))
    kk=cv2.resize(k,s,interpolation=cv2.INTER_AREA); c=cv2.resize(im*k[...,None],s,interpolation=cv2.INTER_AREA)/np.maximum(kk,1e-6)[...,None]
    c=fill(c,(kk<1e-3).astype(np.uint8)); up=cv2.resize(c,(w,h),interpolation=cv2.INTER_CUBIC)
    o=np.where(m[...,None]>0,up,im)
    for _ in range(60): o=np.where(m[...,None]>0,cv2.blur(o,(3,3)),im)
    return o
bg=fill(med,m)
# fabric grain back into filled parts, sampled from the real cloth
g=med-cv2.GaussianBlur(med,(0,0),1.6); p=g[:110,400:580]; t=np.tile(np.vstack([np.hstack([p,p[:,::-1]]),np.hstack([p[::-1],p[::-1,::-1]])]),(8,4,1))[:H,:W]
bg=np.clip(np.where(m[...,None]>0,bg+t*.9,bg),0,255).astype(np.uint8)
cv2.imwrite('n/img/blue.png',cv2.resize(bg,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4))
q=rd(glob.glob('ads/1-*1200x1200.jpg')[0]); r=rd(glob.glob('ads/0-*1080x1920.jpg')[0])
bar=q[1078:1158,360:1100].copy(); mk=cv2.dilate((bar[...,2]<150).astype(np.uint8),np.ones((9,9))); bar=cv2.inpaint(bar,mk,7,cv2.INPAINT_TELEA)
cv2.imwrite('n/img/gold.png',cv2.resize(bar,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4))
up=lambda a,n:cv2.imwrite('n/img/'+n,cv2.resize(a,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4))
up(q[370:842,66:1134],'woman.jpg'); up(r[504:1390,60:1030],'living.jpg')
for x,n in zip([66,249,431,614,797,979],['clean','install','curtains','fixtures','shutter','lock']): up(q[884:(996 if n in('clean','curtains','fixtures','lock') else 988),x:x+155],n+'.png')
print('card',q[1040,80],q[890,250]); v=bg.reshape(-1,3); L=v.sum(1); o=np.argsort(L)
for f in (.05,.5,.97): 
    c=v[o[int(f*len(o))-300:int(f*len(o))+300]].mean(0)[::-1]; print(f,'#%02X%02X%02X'%tuple(int(x) for x in c))
