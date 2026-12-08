from PIL import Image,ImageDraw,ImageFont
import math,os
from pathlib import Path
P=Path(__file__).parent
S=480; ink='#292323'; orange='#f58a26'; cream='#fff0d6'; purple='#795d94'; green='#79a98b'; gray='#b8b5ae'; white='#fffaf0'
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def ease(x): x=max(0,min(1,x));return x*x*(3-2*x)
def draw(kind,t):
 im=Image.new('RGBA',(S,S));d=ImageDraw.Draw(im)
 def rr(b,c,r=14,w=5):d.rounded_rectangle(b,r,fill=c,outline=ink,width=w)
 def el(b,c,w=5):d.ellipse(b,fill=c,outline=ink,width=w)
 def line(p,c=ink,w=5):d.line(p,fill=c,width=w,joint='curve')
 def poly(p,c,w=5):d.polygon(p,fill=c);line(p+[p[0]],ink,w)
 def txt(x,y,s,n=24,c=ink):d.text((x,y),s,font=ImageFont.truetype(F,n),fill=c,anchor='mm')
 def rays(x,y,p=1):
  for a in range(0,360,45):
   r=math.radians(a);line([(x+math.cos(r)*29,y+math.sin(r)*29),(x+math.cos(r)*(29+25*p),y+math.sin(r)*(29+25*p))],orange,5)
 def doc(x,y,w=125,h=160):
  poly([(x,y),(x+w-25,y),(x+w,y+25),(x+w,y+h),(x,y+h)],cream);poly([(x+w-25,y),(x+w-25,y+25),(x+w,y+25)],orange,3)
  for j in range(4):line([(x+15,y+50+j*20),(x+w-15-(j%2)*18,y+50+j*20)],ink,3)
 def window(x,y,w,h,progress):
  rr((x,y,x+w,y+h),cream,12);rr((x,y,x+w,y+35),purple,9)
  for j in range(3):el((x+12+j*15,y+12,x+20+j*15,y+20),orange,2)
  for j in range(5):
   q=max(0,min(1,progress*6-j));line([(x+18,y+56+j*20),(x+18+(w-45-j%2*34)*q,y+56+j*20)],ink,4)
 p=ease(t*1.6);q=ease((t-.35)*2)
 if kind in ('robot','nos','palec'):
  k=1-p if kind=='robot' else 0
  # independently moving flat illustrated robot limbs
  for s in [-1,1]:
   x=240+s*(74+65*k); y=268+40*k
   a=(x,y);b=(x+s*25,y+47);c=(x+s*29,y+86)
   if kind=='palec' and s==1:
    b=(x+42,y-10-25*q);c=(x+47,y+35-104*q)
   line([a,b,c],ink,22);line([a,b,c],gray,12);el((a[0]-19,a[1]-19,a[0]+19,a[1]+19),orange);el((b[0]-13,b[1]-13,b[0]+13,b[1]+13),gray)
   rr((c[0]-19,c[1]-18,c[0]+19,c[1]+21),cream,12)
   if kind=='palec' and s==1 and q>.2:rr((c[0]-8,c[1]-18-28*q,c[0]+10,c[1]+1),cream,8)
   x=240+s*(40+22*k); y=344+46*k
   rr((x-24,y-6,x+24,y+63),cream,16);rr((x-29,y+43,x+29,y+67),orange,12)
  rr((174,224,306,339),cream,35);rr((214,261,267,314),orange,13);rr((221,207,259,229),gray,8)
  y=110-60*k
  line([(270,y+7),(286,y-25)],ink,6);el((274,y-38,298,y-14),orange)
  for x in (167,313):el((x-17,y+40,x+17,y+91),orange)
  rr((170,y,310,y+116),cream,39);rr((184,y+16,296,y+101),ink,29)
  for x in (213,267):
   d.arc((x-12,y+40,x+12,y+64),180,360,fill=cream,width=5)
  d.arc((223,y+62,257,y+87),0,180,fill=cream,width=5)
  if kind=='nos':
   length=20+105*q;poly([(279,y+64),(279+length,y+56),(279+length,y+75),(279,y+79)],orange,4)
 elif kind=='kniha':
  # spine and two independently hinged covers; curved turning leaf
  poly([(55,320),(240,352),(425,320),(425,350),(240,382),(55,350)],purple)
  for s in [-1,1]:
   x=240+s*175;poly([(240,350),(x,319),(x,188),(240,217)],cream)
   for j in range(6):line([(240+s*15,241+j*16),(x-s*14,215+j*16)],'#8d7866',3)
  a=math.pi*(1-p);x=240+175*math.cos(a);y=350-145*math.sin(a)
  poly([(240,217),(x,y-130),(x,y),(240,350)],purple if t<.24 else cream)
  if t>.7:
   a=math.pi*ease((t-.7)*3);x=240+170*math.cos(a);y=350-120*math.sin(a);poly([(240,217),(x,y-130),(x,y),(240,350)],cream)
 elif kind=='razitko':
  doc(95,260,290,170)
  z= -100+155*math.sin(math.pi*min(1,t/.85));y=172+z
  if t>.38:
   el((174,321,304,378),'#f5c5b7',4);txt(239,350,'OVĚŘIT',18,'#b74337')
  rr((160,y+78,320,y+115),purple,10);rr((154,y+59,326,y+93),orange,9);rr((217,y+32,263,y+68),orange,10);el((195,y-23,285,y+50),orange)
  if .32<t<.52:rays(335,275,1)
 elif kind=='retez':
  shift=75*ease((t-.42)*2.5)
  for i in range(5):
   x=73+i*84+(-shift if i<2 else shift if i>2 else 0)
   if i==2 and t>.42:
    for s in [-1,1]:
     xx=x+s*(27+shift);d.arc((xx-42,194,xx+42,286),90 if s<0 else -90,270 if s<0 else 90,fill=ink,width=32);d.arc((xx-42,194,xx+42,286),90 if s<0 else -90,270 if s<0 else 90,fill=gray,width=21)
   else:
    d.rounded_rectangle((x-56,205+(i%2)*12,x+56,275-(i%2)*12),28,outline=ink,width=27);d.rounded_rectangle((x-56,205+(i%2)*12,x+56,275-(i%2)*12),28,outline=gray,width=17)
  if t>.42:
   for j in range(7):
    a=j*2.4;r=shift*1.5;el((240+math.cos(a)*r-4,240+math.sin(a)*r-4,240+math.cos(a)*r+4,240+math.sin(a)*r+4),orange,2)
 elif kind in ('monitor','chat','prompt','neexistujici'):
  if kind=='monitor':
   rr((51,95,429,345),ink,20);window(70,114,340,210,p);rr((216,345,264,392),gray,8);rr((155,387,325,403),orange,8)
  else:
   h=110+230*p;window(55,70,370,h,p)
   if t>.45:
    rr((85,245,395,300),white,18);txt(240,273,('NEEXISTUJÍCÍ' if kind=='neexistujici' else 'Ověř zdroje' if kind=='prompt' else 'Jak to funguje?')[:int(30*q)],23,ink)
   if kind=='neexistujici' and t>.65:line([(105,306),(375,306)],'#c64635',7)
 elif kind in ('dokumenty','web','citace'):
  for j in range(3):
   a=ease((t-j*.1)*2);x=170+(j-1)*110*a;y=150+abs(j-1)*65*a
   if kind=='web':window(x,y,145,160,a)
   else:doc(x,y,135,174)
  if kind=='citace':txt(240,380,'„  “',65,purple)
 elif kind in ('kolo','pravdepodobnost','nejistota'):
  x=y=240
  if kind=='kolo':
   for j in range(12):
    a=j*math.tau/12+t*math.tau;poly([(x+math.cos(a-.10)*99,y+math.sin(a-.10)*99),(x+math.cos(a-.11)*135,y+math.sin(a-.11)*135),(x+math.cos(a+.11)*135,y+math.sin(a+.11)*135),(x+math.cos(a+.10)*99,y+math.sin(a+.10)*99)],orange,3)
   el((x-112,y-112,x+112,y+112),orange);el((x-36,y-36,x+36,y+36),cream)
   for i in range(6):
    a=i*math.tau/6+t*math.tau;el((x+73*math.cos(a)-12,y+73*math.sin(a)-12,x+73*math.cos(a)+12,y+73*math.sin(a)+12),cream,3)
  else:
   el((95,95,385,385),cream);d.arc((115,115,365,365),180,250,fill=green,width=22);d.arc((115,115,365,365),250,360,fill=orange,width=22)
   a=math.pi+math.pi*(.75*p if kind=='pravdepodobnost' else .5+.18*math.sin(t*9));line([(240,240),(240+105*math.cos(a),240+105*math.sin(a))],ink,10);el((225,225,255,255),purple);txt(240,300,'%' if kind=='pravdepodobnost' else '?',48)
 elif kind in ('lupa','overeni'):
  doc(135,104,210,270);x=145+155*p;y=170+95*math.sin(t*3);line([(x+40,y+40),(x+100,y+100)],ink,28);line([(x+40,y+40),(x+100,y+100)],orange,17);el((x-64,y-64,x+64,y+64),'#d0e7dc',7);line([(x-26,y),(x-7,y+20),(x+33,y-26)],green,12)
 elif kind=='zarovka':
  el((153,85,327,269), '#ffcf58' if p>.25 else cream);rr((201,246,279,315),gray,13);line([(205,268),(275,268)],ink,4);line([(205,287),(275,287)],ink,4);line([(219,245),(205,178),(240,201),(275,178),(261,245)],ink,4)
  if p>.25:
   for i in range(9):
    a=i*math.tau/9;line([(240+112*math.cos(a),177+112*math.sin(a)),(240+(120+35*q)*math.cos(a),177+(120+35*q)*math.sin(a))],orange,6)
 elif kind=='deformace':
  for j in range(3):
   x=110+j*130;y=240;v=math.sin(t*math.tau+j)*35
   rr((x-48-v/3,y-65+v,x+48+v/3,y+65-v),[orange,purple,green][j],22)
   txt(x,y,'?',38)
 return im
names='robot palec nos kniha razitko retez monitor chat prompt neexistujici dokumenty web citace kolo pravdepodobnost nejistota lupa overeni zarovka deformace'.split()
for k in names:
 frames=[draw(k,i/59) for i in range(60)]
 frames[0].save(P/(k+'.webp'),save_all=True,append_images=frames[1:],duration=33,loop=0,lossless=True)
 frames[0].save(P/(k+'.gif'),save_all=True,append_images=frames[1:],duration=33,loop=0,disposal=2,transparency=0)
 print(k,flush=True)
