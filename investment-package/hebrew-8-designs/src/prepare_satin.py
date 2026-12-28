# resizes the brand's blue and gold cloth pictures; colours are not changed
# usage: prepare_satin.py blue.jpg gold.jpg img/
import cv2,numpy as np,sys
b,g,o=cv2.imread(sys.argv[1]),cv2.imread(sys.argv[2]),sys.argv[3]
q=[cv2.IMWRITE_JPEG_QUALITY,93]
cv2.imwrite(o+'/satin-blue.jpg',cv2.resize(b,None,fx=4.11,fy=4.11,interpolation=cv2.INTER_CUBIC),q)
cv2.imwrite(o+'/satin-gold.jpg',cv2.resize(g,None,fx=2.94,fy=2.94,interpolation=cv2.INTER_CUBIC),q)
r=np.rot90(g)[432:475,925:1225]
cv2.imwrite(o+'/gold-strip.png',cv2.resize(r,(1500,215),interpolation=cv2.INTER_CUBIC))
