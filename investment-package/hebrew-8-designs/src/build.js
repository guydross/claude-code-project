const {chromium}=require('playwright'),fs=require('fs');fs.mkdirSync(__dirname+'/out',{recursive:true});
// name, plain information, photo
const P=[['מנעול חכם','קוד כניסה במקום החלפת צילינדר','lock'],['חשמל חכם לתריסים','סגירה ואוורור מרחוק','shutter'],['שליטה בדוד ובתאורה','חיסכון בחשמל בין שוכרים','boiler'],['גופי תאורה','דירה מוארת שנעים לראות','lights'],['וילונות','מראה חמים ומזמין','curtain'],['שירות ניקיון','דירה נקייה ומוכנה לכניסה','clean'],['עורך דין','לחוזה שכירות או מכירה, למי שרוצה','lawyer']];
const POS=['50% 42%','25% 45%','50% 50%','50% 45%','50% 45%','0 25%','50% 45%'];
const box=(x,y,w,h,inner,cls='',r=24)=>`<div class="gf abs ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--r:${r}px">${inner}</div>`;
const pi=i=>img(P[i][2],POS[i]),wn=i=>P[i][2]+(i==2||i==6?'w':''),pw=i=>img(wn(i),POS[i]);
const img=(f,p='50% 50%')=>`<div class="im" style="background-image:url(img/${f}.jpg);background-position:${p}"></div>`;
const at=(x,y,w,s,extra='')=>`<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;${extra}">${s}</div>`;
const brand=(right,y,s=112,cls='gold')=>`<div class="abs brand" style="right:${right}px;top:${y}px"><div class="gf" style="width:${s}px;height:${s}px;--r:22px"><div class="logo"></div></div><div class="${cls}" style="font-size:${s*.42}px;font-weight:700">דייר ישראלי</div></div>`;
const G=(t,s)=>`<div class="gold" style="font-size:${s}px">${t}</div>`,W=(t,s,c='#fff')=>`<div style="font-size:${s}px;font-weight:700;color:${c};line-height:1.2">${t}</div>`;
const txt=(i,a,b,c='#fff')=>`<div class="tx" style="color:${c}"><b style="font-size:${a}px">${P[i][0]}</b><span style="font-size:${b}px">${P[i][1]}</span></div>`;
const app=`<svg width="32" height="38" viewBox="0 0 384 512"><path fill="#fff" d="M318.700 268.700c-.2-36.700 16.400-64.400 50-84.800-18.800-26.900-47.200-41.700-84.700-44.600-35.500-2.800-74.300 20.700-88.500 20.700-15 0-49.400-19.700-76.400-19.700C63.300 141.200 4 184.800 4 273.500q0 39.300 14.400 81.200c12.800 36.700 59 126.700 107.200 125.200 25.200-.6 43-17.900 75.800-17.900 31.800 0 48.300 17.900 76.400 17.900 48.600-.7 90.400-82.500 102.600-119.300-65.200-30.700-61.700-90-61.700-91.900zm-56.600-164.200c27.300-32.400 24.800-61.900 24-72.500-24.100 1.400-52 16.400-67.900 34.900-17.500 19.800-27.800 44.300-25.600 71.900 26.100 2 49.900-11.400 69.500-34.300z"/></svg><div><span>Download on the</span><b>App Store</b></div>`;
const foot=(cls='')=>`<div class="abs app" dir="ltr">${app}</div><div class="abs bar ${cls}" dir="ltr">DAYARIL.CO.IL</div>`;
const num=(n,s=54)=>`<div class="num" style="width:${s}px;height:${s}px;font-size:${s*.55}px">${n}</div>`;
const bg=(flip='')=>`<div class="bg" style="transform:${flip||'none'}"></div>`;
const extra=(y=1187,x=54,w=972,c='#fff',f=23)=>at(x,y,w,'למי שרוצה: אפשר להוסיף גם שירותי תיווך, בנפרד מהחבילה',`text-align:center;font-size:${f}px;font-weight:600;line-height:1.3;color:${c}`);
const V={};

const cell=(x,y,w,h,i,a=30,b=22)=>box(x,y,w,h,`<div class="cap">${pi(i)}${txt(i,a,b)}</div>`,'',20);

// 1 photo mosaic
V['1-פסיפס']=bg()+brand(54,40)+at(54,160,972,W('חבילת דירה להשקעה',62)+G('מה שאנחנו צריכים, מתי שאנחנו רוצים',42))+
 [0,1,2].map((i,k)=>cell(710-k*328,306,316,440,i,29,22)).join('')+[3,4,5,6].map((i,k)=>cell(792-k*246,758,234,416,i,27,21)).join('')+extra()+foot();
// 2 full-bleed photo with satin panel
V['2-תמונה-מלאה']=`<div class="abs" style="left:0;right:0;top:0;height:580px;background:url(img/room-curtain.jpg) 50% 24%/cover"></div><div class="abs" style="left:0;right:0;top:576px;bottom:0;overflow:hidden"><div class="bg" style="inset:auto 0 0 0;height:1350px;transform:rotate(180deg)"></div></div><div class="abs goldline" style="left:0;right:0;top:572px;height:6px"></div>`+
 box(700,40,340,150,`<div class="navy" style="gap:16px;padding:0 16px"><div class="gf" style="width:112px;height:112px;--r:20px;flex:none"><div class="logo"></div></div><div class="gold" style="font-size:33px;line-height:1.15">דייר<br>ישראלי</div></div>`)+
 at(54,592,972,W('חבילת דירה להשקעה',62)+G('הפתרונות החכמים של היום בסטנדרט השירות של פעם',38))+
 `<div class="abs" style="left:54px;right:54px;top:740px;height:430px;display:flex;flex-direction:column;justify-content:space-between">${P.map((p,i)=>`<div class="ln">${num(i+1,46)}<b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>`+extra()+foot();
// 3 floor plan
const room=(x,y,w,h,i,ph=h-94)=>box(x,y,w,ph,pw(i),'',12)+at(x,y+ph+10,w,`<div style="display:flex;gap:10px;align-items:center">${num(i+1,46)}${txt(i,w>400?29:25,w>400?23:20)}</div>`);
V['3-תוכנית-דירה']=bg('scaleX(-1)')+brand(54,34,104)+at(54,146,972,W('חבילת דירה להשקעה',58)+G('המקום שאנחנו בוחרים את מה שמתאים לנו,<br>מתי שנוח לנו ואיך שאנחנו רוצים',34))+
`<svg class="abs" style="left:54px;top:320px" width="972" height="856" viewBox="0 0 972 856" fill="none"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="972" y2="856"><stop stop-color="#F3D172"/><stop offset=".5" stop-color="#DCA041"/><stop offset="1" stop-color="#F3D172"/></linearGradient></defs><rect x="6" y="6" width="960" height="844" fill="#042551"/><g stroke="url(#g)" stroke-width="10" stroke-linecap="square"><path d="M6 6H966V850H6zM486 6V110M486 190V288M6 288H200M290 288H680M770 288H966M328 288V390M328 470V572M644 288V390M644 470V572M6 572H200M290 572H680M770 572H966M486 572V670M486 750V850"/></g></svg>`+
room(560,342,446,250,1)+room(74,342,446,250,4)+room(716,626,290,250,0)+room(400,626,280,250,3)+room(74,626,290,250,2)+room(560,908,446,250,5)+room(74,908,446,250,6)+extra()+foot();
// 4 light catalogue
V['4-קטלוג']=`<div class="abs" style="inset:0;background:#F3F2EE"></div><div class="abs" style="left:0;right:0;top:0;height:290px;overflow:hidden"><div class="bg" style="inset:0 0 auto 0;height:1350px"></div></div><div class="abs goldline" style="left:0;right:0;top:286px;height:6px"></div>`+brand(54,30,100)+at(54,138,972,W('חבילת דירה להשקעה',60)+G('המקום בו השירות הוא המהות',42))+
 P.map((p,i)=>{const y=305+i*125,l=i%2;return box(l?54:706,y,320,117,pw(i),'',16)+at(l?398:54,y,628,`<div style="height:117px;display:flex;align-items:center;gap:20px">${num(i+1,58)}${txt(i,34,25,'#042551')}</div>`)}).join('')+extra(1186,54,972,'#042551')+foot();
// 5 medallions around the logo
const md=(x,y,i)=>at(x,y,320,`<div class="ring"><div style="background:url(img/${P[i][2]}.jpg) ${['50% 50%','14% 50%','50% 50%','50% 50%','50% 50%','12% 0','50% 50%'][i]}/${i==5?'260%':'cover'}"></div></div>${txt(i,28,21)}`,'text-align:center');
V['5-מדליונים']=bg('scaleY(-1)')+at(54,30,972,W('חבילת דירה להשקעה',62)+G('שלנו, בשבילנו',52),'text-align:center')+
 md(722,212,0)+md(38,212,1)+at(380,212,320,`<div class="gf" style="width:200px;height:200px;--r:36px;margin:0 auto"><div class="logo" style="border-radius:33px"></div></div><div class="gold" style="font-size:42px;margin-top:8px">דייר ישראלי</div>`,'text-align:center')+
 md(722,534,2)+md(380,534,3)+md(38,534,4)+md(551,856,5)+md(209,856,6)+extra()+foot();
// 6 full-width photo bands
V['6-רצועות']=bg('rotate(180deg)')+brand(54,34,104)+at(54,146,972,W('חבילת דירה להשקעה',60)+G('מה שאנחנו צריכים, מתי שאנחנו רוצים',42))+
 P.map((p,i)=>box(54,292+i*126.500,972,118,`<div class="band"><div style="background:url(img/${wn(i)}.jpg) ${['50% 45%','50% 42%','50% 50%','50% 40%','50% 45%','50% 24%','50% 45%'][i]}/cover"></div><i></i><section>${num(i+1,58)}${txt(i,34,25)}</section></div>`,'',18)).join('')+extra()+foot();
// 7 agent at the door, apartment below, list beside
V['7-מתווך-בדלת']=`<div class="abs" style="left:0;top:0;width:480px;height:640px;background:url(img/agent.jpg) 74% 0/cover"></div><div class="abs" style="left:0;top:640px;width:480px;height:710px;background:url(img/room.jpg) 38% 50%/cover"></div><div class="abs goldline" style="left:0;width:480px;top:637px;height:6px"></div><div class="abs" style="left:480px;right:0;top:0;bottom:0;overflow:hidden"><div class="bg" style="inset:0 0 0 -480px"></div></div><div class="abs goldline v" style="left:477px;top:0;bottom:0;width:6px"></div>`+brand(36,34,100)+
 at(516,146,528,W('חבילת דירה<br>להשקעה',58)+`<div style="height:6px"></div>`+G('המקום שמחבר, היחיד שמשלב את כל סוגי הספקים וכל בעלי המקצוע בצורה שמתאימה לנו, הדיירים',28))+
 `<div class="abs" style="left:516px;top:424px;width:528px;height:724px;display:flex;flex-direction:column;justify-content:space-between">${P.map((p,i)=>`<div class="gf" style="height:96px;--r:16px"><div class="card" style="padding:0 16px;gap:14px">${num(i+1,50)}${txt(i,28,22,'#042551')}</div></div>`).join('')}</div>`+at(516,1158,528,'למי שרוצה: אפשר להוסיף גם שירותי תיווך,<br>בנפרד מהחבילה','text-align:center;font-size:21px;font-weight:600;line-height:1.3')+`<div class="half">${foot()}</div>`;
// 8 gold satin frame
V['8-זהב']=`<div class="abs" style="inset:0;background:url(img/goldsatin.jpg) 50% 40%/cover"></div><div class="abs" style="left:48px;right:48px;top:48px;bottom:48px;border-radius:34px;overflow:hidden;box-shadow:0 0 0 3px #9F6D24,0 14px 40px #010D2B"><div class="bg" style="transform:scaleX(-1)"></div></div>`+brand(92,72,104)+
 at(92,186,896,W('חבילת דירה להשקעה',62)+G('הפתרונות החכמים של היום<br>בסטנדרט השירות של פעם',42))+box(92,390,896,270,img('room-light','50% 31%'))+
 `<div class="abs" style="left:92px;top:676px;width:896px;height:438px;display:flex;flex-wrap:wrap;gap:12px">${P.map((p,i)=>`<div class="gf" style="--r:16px;height:100px;width:${i==6?896:442}px"><div class="card" style="padding:0 14px;gap:14px;${i==6?'justify-content:center':''}">${num(i+1,48)}${txt(i,28,22,'#042551')}</div></div>`).join('')}</div>`+extra(1130,92,896)+`<div class="in8">${foot()}</div>`;
const face=[400,600,700,800].map(w=>`@font-face{font-family:OS;font-weight:${w};src:url(img/he${w}.woff2);unicode-range:U+0590-05FF,U+FB1D-FB4F}@font-face{font-family:OS;font-weight:${w};src:url(img/la${w}.woff2);unicode-range:U+0000-00FF,U+2000-206F}`).join('');
const css=face+`*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:OS;background:#010D2B;color:#fff}
.bg{position:absolute;inset:0;background:url(img/blue.png) 0 0/100% 100%}.abs{position:absolute}
.gf{padding:3px;border-radius:var(--r);background:linear-gradient(180deg,#F3D172,#DCA041 50%,#9F6D24);box-shadow:0 8px 20px #010D2B88}.gf>*{border-radius:calc(var(--r) - 3px)}
.im{width:100%;height:100%;background-size:cover}.goldline{background:linear-gradient(90deg,#9F6D24,#F3D172,#DCA041,#F3D172,#9F6D24)}.goldline.v{background:linear-gradient(180deg,#9F6D24,#F3D172,#DCA041,#F3D172,#9F6D24)}
.gold{background:url(img/gold.png) 30% 50%/1300px 100%;-webkit-background-clip:text;color:transparent;line-height:1.28;font-weight:700}
.brand{display:flex;align-items:center;gap:20px}.logo{width:100%;height:100%;background:url(img/logo.png) center/100%}
.tx b{display:block;font-weight:700;line-height:1.2}.tx span{display:block;text-wrap:balance;font-weight:600;line-height:1.3;margin-top:3px}
.num{flex:none;border-radius:50%;background:url(img/gold.png) 50%/cover;color:#042551;font-weight:800;display:grid;place-items:center;line-height:1;border:2px solid #9F6D24}
.cap{height:100%;display:flex;flex-direction:column;background:#042551;overflow:hidden}.cap .im{flex:1;height:auto}.cap .tx{padding:12px 14px 14px;border-top:3px solid #DCA041;min-height:142px}
.navy{width:100%;height:100%;background:#042551;display:flex;align-items:center}
.ln{display:flex;align-items:center;gap:18px}.ln b{font-size:30px;font-weight:700;width:330px}.ln span{font-size:25px;font-weight:600}
.ring{width:206px;height:206px;border-radius:50%;margin:0 auto 8px;padding:8px;background:url(img/gold.png) 50%/cover;box-shadow:0 10px 24px #010D2B}.ring div{width:100%;height:100%;border-radius:50%;border:3px solid #042551}
.strip{height:100%;display:flex;flex-direction:column;overflow:hidden;background:#042551}.st{height:252px;padding:16px 10px;text-align:center;border-top:3px solid #DCA041;display:flex;flex-direction:column;align-items:center;gap:8px}.st b{font-size:26px;line-height:1.15}.st span{font-size:21px;font-weight:600;line-height:1.28}
.band{position:relative;height:100%;overflow:hidden;background:#042551}.band>div:first-child{position:absolute;left:0;top:0;bottom:0;width:440px}.band i{position:absolute;left:240px;top:0;bottom:0;width:201px;background:linear-gradient(90deg,#04255100,#042551)}.band section{position:absolute;right:20px;top:0;bottom:0;display:flex;align-items:center;gap:18px}.band{position:relative;height:100%;overflow:hidden;background:#042551}.band>div:first-child{position:absolute;left:0;top:0;bottom:0;width:440px}.band i{position:absolute;left:240px;top:0;bottom:0;width:201px;background:linear-gradient(90deg,#04255100,#042551)}.band section{position:absolute;right:20px;top:0;bottom:0;display:flex;align-items:center;gap:18px}.card{width:100%;height:100%;background:#F3F2EE;display:flex;align-items:center;gap:18px;padding:0 20px}
.app{left:54px;bottom:42px;width:214px;height:78px;background:#000;border:2px solid #fff;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:12px;color:#fff}.app span{display:block;font-size:14px;line-height:1.2}.app b{font-size:26px;line-height:1.1;font-weight:600}
.bar{left:288px;right:54px;bottom:42px;height:78px;border-radius:40px;background:url(img/gold.png) 50%/cover;color:#042551;font-size:35px;font-weight:700;display:grid;place-items:center}
.half .app{left:516px;width:190px}.half .app b{font-size:23px}.half .app span{font-size:12px}.half .bar{left:720px;right:36px;font-size:29px}.in8 .app{left:92px;bottom:88px}.in8 .bar{left:326px;right:92px;bottom:88px}`;
(async()=>{const b=await chromium.launch();for(const [n,h] of Object.entries(V)){const f=`${__dirname}/${n}.html`;fs.writeFileSync(f,`<!DOCTYPE html><html lang="he" dir="rtl"><meta charset="utf-8"><style>${css}</style><body>${h}</body></html>`);const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
const o=await p.evaluate(()=>[...document.querySelectorAll('.card,.cap,.navy')].filter(e=>e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1).map(e=>e.innerText));if(o.length)console.log(n,'overflow',o);
await p.screenshot({path:`${__dirname}/out/${n}.png`});await p.close()}await b.close()})()
