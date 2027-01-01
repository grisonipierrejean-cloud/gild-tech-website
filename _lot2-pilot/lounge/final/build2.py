import base64,json,sys,cv2
D=sys.argv[1];P='/home/claude/pilote/pk/'
B=lambda f:'data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode()
src={}
for m in('blue','day'):
    for c in('up','down'):
        cv2.imwrite(f'/tmp/{c}_{m}.webp',cv2.imread(f'{D}/cap_{c}_{m}.png'),[cv2.IMWRITE_WEBP_QUALITY,84])
    src[m]=[B(f'{P}tour_{m}_1.webp'),B(f'{P}tour_{m}_2.webp'),B(f'/tmp/up_{m}.webp'),B(f'/tmp/down_{m}.webp')]
s=open('v2.html').read().replace('/*SRC*/{}',json.dumps(src))
s=s.replace('</title>','</title>\n<meta name="claude:search" content="Visite à 360° du séjour et de la salle à manger de la Villa 15. On glisse dans tous les sens pour regarder partout, y compris le plafond et le sol, et on bascule entre la lumière du jour et l\'heure bleue. Panorama plein écran, photo-réaliste, pour téléphone et ordinateur.">',1)
open(sys.argv[2],'w').write(s);print(len(s)//1000,'ko')
