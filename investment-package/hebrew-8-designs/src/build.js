const {chromium}=require('playwright'),fs=require('fs');fs.mkdirSync(__dirname+'/out',{recursive:true});
// name, plain information, photo
const P=[['מנעול חכם','קוד כניסה במקום החלפת צילינדר','lock'],['חשמל חכם לתריסים','סגירה ואוורור מרחוק','shutter'],['שליטה בדוד ובתאורה','חיסכון בחשמל בין שוכרים','boiler'],['גופי תאורה','דירה מוארת שנעים לראות','lights'],['וילונות','מראה חמים ומזמין','curtain'],['שירות ניקיון','דירה נקייה ומוכנה לכניסה','clean'],['עורך דין','לחוזה שכירות או מכירה, למי שרוצה','lawyer']];
const POS=['50% 42%','25% 45%','50% 50%','50% 45%','50% 45%','0 25%','50% 45%'];
const box=(x,y,w,h,inner,cls='',r=24)=>`<div class="gf abs ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--r:${r}px">${inner}</div>`;
const pi=i=>img(P[i][2],POS[i]),wn=i=>P[i][2]+(i==0||i==2||i==6?'w':''),pw=i=>img(wn(i),POS[i]);
const img=(f,p='50% 50%')=>`<div class="im" style="background-image:url(img/${f}.jpg);background-position:${p}"></div>`;
const at=(x,y,w,s,extra='')=>`<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;${extra}">${s}</div>`;
const brand=(right,y,s=112,cls='gold')=>`<div class="abs brand" style="right:${right}px;top:${y}px"><div class="gf" style="width:${s}px;height:${s}px;--r:22px"><div class="logo"></div></div><div class="${cls}" style="font-size:${s*.42}px;font-weight:700">דייר ישראלי</div></div>`;
const G=(t,s)=>`<div class="gold" style="font-size:${s}px">${t}</div>`,W=(t,s,c='#fff')=>`<div style="font-size:${s}px;font-weight:700;color:${c};line-height:1.2">${t}</div>`;
const txt=(i,a,b,c='#fff')=>`<div class="tx" style="color:${c}"><b style="font-size:${a}px">${P[i][0]}</b><span style="font-size:${b}px">${P[i][1]}</span></div>`;
const app=`<svg width="32" height="38" viewBox="0 0 384 512"><path fill="#fff" d="M318.700 268.700c-.2-36.700 16.400-64.400 50-84.800-18.800-26.900-47.200-41.700-84.700-44.600-35.500-2.800-74.300 20.700-88.500 20.700-15 0-49.400-19.700-76.400-19.700C63.300 141.200 4 184.800 4 273.500q0 39.300 14.400 81.200c12.800 36.700 59 126.700 107.200 125.200 25.200-.6 43-17.900 75.800-17.900 31.800 0 48.300 17.900 76.400 17.900 48.600-.7 90.400-82.500 102.600-119.300-65.200-30.700-61.700-90-61.700-91.900zm-56.600-164.200c27.300-32.400 24.800-61.900 24-72.500-24.100 1.400-52 16.400-67.900 34.900-17.500 19.800-27.800 44.300-25.600 71.900 26.100 2 49.900-11.400 69.500-34.300z"/></svg><div><span>Download on the</span><b>App Store</b></div>`;
const foot=(cls='')=>`<div class="abs app" dir="ltr">${app}</div><div class="abs bar ${cls}" dir="ltr">DAYARIL.CO.IL</div>`;
// line icons, one per item
const IC=[
'<rect x="7" y="4" width="17" height="40" rx="6"/><g fill="C" stroke="none"><circle cx="12.500" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/><circle cx="12.500" cy="18" r="1.900"/><circle cx="18.500" cy="18" r="1.900"/><circle cx="12.500" cy="24" r="1.900"/><circle cx="18.500" cy="24" r="1.900"/></g><circle cx="15.500" cy="34" r="3.500"/><path d="M19 34H43V39"/>',
'<path d="M4 6H44M8 6V43M40 6V43M8 13H40M8 20H40M8 27H40M24 27V37"/><circle cx="24" cy="39.500" r="2.500" fill="C"/>',
'<rect x="4" y="5" width="19" height="31" rx="8"/><path d="M9.500 36V43M17.500 36V43"/><path d="M13.500 13c-3 4.500-4.500 6.500-4.500 9a4.500 4.500 0 0 0 9 0c0-2.500-1.500-4.500-4.500-9z" fill="C" stroke="none"/><path d="M33 34c0-4-5-5-5-11a8.500 8.500 0 0 1 17 0c0 6-5 7-5 11zM33.500 39.500H39.500M36.500 10V6M28 13L25.800 10.500M45 13L47 10.500"/>',
'<path d="M24 3V14M8 30C8 20 15 14 24 14S40 20 40 30Z"/><path d="M19 30a5 5 0 0 0 10 0z" fill="C"/><path d="M24 39V45M12 37L8.500 42M36 37L39.500 42"/>',
'<path d="M3 6H45M8 6V43H18C18 33 21 24 22 6M40 6V43H30C30 33 27 24 26 6M13 12C13 22 12.500 32 12.500 38M35 12C35 22 35.500 32 35.500 38"/>',
'<path d="M31 3L25 21M17 21H33L36 29H13ZM13 29L9 44H38L36 29M18 44L20 36M25 44V36M32 44L30.500 36"/><path d="M9 6L10.600 10.400L15 12L10.600 13.600L9 18L7.400 13.600L3 12L7.400 10.400ZM41 11L42 14L45 15L42 16L41 19L40 16L37 15L40 14Z" fill="C" stroke="none"/>',
'<path d="M24 5V42M14 43H34M8 11C15 11 19 8 24 8S33 11 40 11M10 11L4 28M10 11L16 28M38 11L32 28M38 11L44 28"/><path d="M3 28H17a7 7 0 0 1-14 0zM31 28H45a7 7 0 0 1-14 0z" fill="C"/>'];
const ico=(i,s,c='#042551')=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="2.900" stroke-linecap="round" stroke-linejoin="round">${IC[i].replaceAll('"C"',`"${c}"`)}</svg>`;
const GD='#F3D172',NV='#042551';
const num=(n,s=54,c=GD)=>`<div class="ni" style="color:${c}"><small>${n}</small>${ico(n-1,s,c)}</div>`;
// blue cloth, 1512px wide, placed so that the headline sits on a dark fold
const cloth=(x,y,fx=0,css='')=>`<div class="bg" style="${css}"><div class="bg" style="background-position:${-x}px ${-y}px;background-repeat:no-repeat;transform:${fx?'scaleX(-1)':'none'}"></div></div>`;
const extra=(y=1187,x=54,w=972,c='#fff',f=23)=>at(x,y,w,'למי שרוצה: אפשר להוסיף גם שירותי תיווך, בנפרד מהחבילה',`text-align:center;font-size:${f}px;font-weight:600;line-height:1.3;color:${c}${c=='#fff'?SH:''}`);
// one equation: icon + icon + ... = result
const sy=(t,c)=>`<svg style="flex:none;display:block" width="${c}" height="${c}" viewBox="0 0 20 20" stroke="#fff" stroke-width="2.600" stroke-linecap="round"><path d="${t=='+'?'M10 3V17M3 10H17':'M2 6.500H18M2 13.500H18'}"/></svg>`;
const RES='הכנסה גבוהה ותזרים שקט';
const eq=(x,y,w,h,k=46,f=33)=>box(x,y,w,h,`<div class="eq">${P.map((p,i)=>ico(i,k,GD)).join(sy('+',k*.36))}${sy('=',k*.56)}<div class="gold" style="font-size:${f}px;white-space:nowrap;line-height:1.35">${RES}</div></div>`,'ls',18);
const SH=';text-shadow:0 0 3px #010D2B,0 0 8px #010D2B,0 0 16px #010D2B,0 2px 4px #010D2B';
const V={};

const cell=(x,y,w,h,i,a=30,b=22)=>box(x,y,w,h,`<div class="cap">${i==2?pw(i):pi(i)}<div class="ct">${num(i+1,46)}${txt(i,a,b)}</div></div>`,'',20);

// 1 photo mosaic
V['1-פסיפס']=cloth(160,0)+brand(54,40)+at(54,160,972,W('חבילת דירה להשקעה',62)+G('מה שאנחנו צריכים, מתי שאנחנו רוצים',42))+
 [0,1,2].map((i,k)=>cell(714-k*330,304,312,388,i,29,22)).join('')+[3,4,5,6].map((i,k)=>cell(798-k*248,712,228,380,i,27,21)).join('')+eq(54,1106,972,72)+extra()+foot();
// 2 full-bleed photo with satin panel
V['2-תמונה-מלאה']=`<div class="abs" style="left:0;right:0;top:0;height:490px;background:url(img/room-curtain.jpg) 50% 22%/cover"></div><div class="abs" style="left:0;right:0;top:486px;bottom:0;overflow:hidden">${cloth(160,0)}</div><div class="abs goldline" style="left:0;right:0;top:482px;height:6px"></div>`+
 box(700,40,340,150,`<div class="navy" style="gap:16px;padding:0 16px"><div class="gf" style="width:112px;height:112px;--r:20px;flex:none"><div class="logo"></div></div><div class="gold" style="font-size:33px;line-height:1.15">דייר<br>ישראלי</div></div>`)+
 at(54,500,972,W('חבילת דירה להשקעה',62)+G('הפתרונות החכמים של היום בסטנדרט השירות של פעם',38))+
 `<div class="abs" style="left:54px;right:54px;top:642px;height:454px;display:flex;flex-direction:column;justify-content:space-between">${P.map((p,i)=>`<div class="gf" style="height:54px;--r:14px"><div class="navy ln">${num(i+1,42)}<b>${p[0]}</b><span>${p[1]}</span></div></div>`).join('')}</div>`+eq(54,1112,972,68)+extra()+foot();
// 3 floor plan
const room=(x,y,w,h,i,ph=h-94)=>box(x,y,w,ph,pw(i),'',12)+at(x,y+ph+10,w,`<div style="display:flex;gap:12px;align-items:center">${num(i+1,w>400?56:48)}${txt(i,w>400?29:25,w>400?23:20)}</div>`);
V['3-תוכנית-דירה']=cloth(200,0)+brand(54,34,104)+at(54,146,972,W('חבילת דירה להשקעה',58)+G('המקום שאנחנו בוחרים את מה שמתאים לנו,<br>מתי שנוח לנו ואיך שאנחנו רוצים',34))+
`<div class="abs" style="inset:0;transform-origin:540px 316px;transform:scale(.905)">`+`<svg class="abs" style="left:54px;top:320px" width="972" height="856" viewBox="0 0 972 856" fill="none"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="972" y2="856"><stop stop-color="#F3D172"/><stop offset=".5" stop-color="#DCA041"/><stop offset="1" stop-color="#F3D172"/></linearGradient></defs><rect x="6" y="6" width="960" height="844" fill="#042551"/><g stroke="url(#g)" stroke-width="10" stroke-linecap="square"><path d="M6 6H966V850H6zM486 6V110M486 190V288M6 288H200M290 288H680M770 288H966M328 288V390M328 470V572M644 288V390M644 470V572M6 572H200M290 572H680M770 572H966M486 572V670M486 750V850"/></g></svg>`+
room(560,342,446,250,1)+room(74,342,446,250,4)+room(716,626,290,250,0)+room(400,626,280,250,3)+room(74,626,290,250,2)+room(560,908,446,250,5)+room(74,908,446,250,6)+`</div>`+eq(54,1106,972,72)+extra()+foot();
// 4 light catalogue
V['4-קטלוג']=`<div class="abs" style="inset:0;background:#F3F2EE"></div><div class="abs" style="left:0;right:0;top:0;height:290px;overflow:hidden">${cloth(120,0)}</div><div class="abs goldline" style="left:0;right:0;top:286px;height:6px"></div>`+brand(54,30,100)+at(54,138,972,W('חבילת דירה להשקעה',60)+G('המקום בו השירות הוא המהות',42))+
 P.map((p,i)=>{const y=302+i*110,l=i%2;return box(l?54:826,y,200,94,pw(i),'',16)+at(l?284:54,y,742,`<div style="height:94px;display:flex;align-items:center;gap:20px">${num(i+1,70,NV)}${txt(i,34,25,'#042551')}</div>`)}).join('')+eq(54,1090,972,78)+extra(1187,54,972,'#042551')+foot();
// 5 medallions around the logo
const md=(x,y,i)=>at(x-8,y,336,`<div class="ring"><div style="background:url(img/${P[i][2]}.jpg) ${['50% 50%','14% 50%','50% 50%','50% 50%','50% 50%','12% 0','50% 50%'][i]}/${i==5?'260%':'cover'}"></div></div><div class="mt">${num(i+1,46)}${txt(i,26,20)}</div>`);
V['5-מדליונים']=cloth(120,0,1)+at(54,30,972,W('חבילת דירה להשקעה',62)+G('שלנו, בשבילנו',50),'text-align:center')+
 md(722,204,0)+md(38,204,1)+at(380,204,320,`<div class="gf" style="width:184px;height:184px;--r:34px;margin:0 auto"><div class="logo"></div></div><div class="gold" style="font-size:40px;margin-top:6px">דייר ישראלי</div>`,'text-align:center')+
 md(722,502,2)+md(380,502,3)+md(38,502,4)+md(551,800,5)+md(209,800,6)+eq(54,1104,972,74)+extra()+foot();
// 6 full-width photo bands
V['6-רצועות']=cloth(240,0,1)+brand(54,34,104)+at(54,146,972,W('חבילת דירה להשקעה',60)+G('מה שאנחנו צריכים, מתי שאנחנו רוצים',42))+
 P.map((p,i)=>box(54,294+i*112,972,98,`<div class="band"><div style="background:url(img/${wn(i)}.jpg) ${['50% 50%','30% 42%','50% 50%','50% 52%','50% 45%','0 24%','50% 50%'][i]}/cover"></div><section>${num(i+1,68)}${txt(i,36,27)}</section></div>`,'',18)).join('')+eq(54,1088,972,84)+extra()+foot();
// 7 agent at the door, apartment below, list beside
V['7-מתווך-בדלת']=`<div class="abs" style="left:0;top:0;width:480px;height:1350px;background:url(img/agent2.jpg) 25% 0/auto 100%"></div><div class="abs" style="left:480px;right:0;top:0;bottom:0;overflow:hidden">${cloth(560,0)}</div><div class="abs goldline v" style="left:477px;top:0;bottom:0;width:6px"></div>`+brand(36,34,100)+
 at(516,146,528,W('חבילת דירה<br>להשקעה',58)+`<div style="height:6px"></div>`+G('המקום שמחבר, היחיד שמשלב את כל סוגי הספקים וכל בעלי המקצוע בצורה שמתאימה לנו, הדיירים',28))+
 P.map((p,i)=>box(516,424+i*88,528,74,`<div class="card" style="padding:0 16px;gap:14px">${num(i+1,52,NV)}${txt(i,27,21,'#042551')}</div>`,'',16)).join('')+
 box(516,1042,528,106,`<div class="eq" style="flex-direction:column;justify-content:center;gap:2px"><div style="display:flex;align-items:center;gap:11px">${P.map((p,i)=>ico(i,40,GD)).join(sy('+',15))}</div><div style="display:flex;align-items:center;gap:14px">${sy('=',26)}<div class="gold" style="font-size:36px;line-height:1.3">${RES}</div></div></div>`,'ls',18)+
 at(516,1158,528,'למי שרוצה: אפשר להוסיף גם שירותי תיווך,<br>בנפרד מהחבילה','text-align:center;font-size:21px;font-weight:600;line-height:1.3'+SH)+`<div class="half">${foot()}</div>`;
// 8 gold satin frame
V['8-זהב']=`<div class="abs" style="inset:0;background:url(img/satin-gold.jpg) 50% 40%/cover"></div><div class="abs" style="left:40px;right:40px;top:40px;bottom:40px;border-radius:34px;overflow:hidden;box-shadow:0 0 0 3px #9F6D24,0 14px 40px #010D2B">${cloth(160,-436)}<div class="abs" style="left:0;right:0;top:0"><div class="im" style="height:436px;background-image:url(img/hawaii.jpg);background-position:50% 45%"></div><div class="goldline" style="height:6px"></div></div></div>`+
 at(72,494,936,`<div style="display:flex;justify-content:space-between;align-items:center"><div>${W('חבילת דירה להשקעה',60)}${G('הפתרונות החכמים של היום<br>בסטנדרט השירות של פעם',36)}</div><div class="gf" style="width:142px;height:142px;--r:28px;flex:none"><div class="logo"></div></div></div>`)+
 P.map((p,i)=>box(i==6?72:i%2?72:552,678+(i>>1)*90,i==6?936:456,74,`<div class="card" style="padding:0 16px;gap:14px;${i==6?'justify-content:center':''}">${num(i+1,52,NV)}${txt(i,27,21,'#042551')}</div>`,'',16)).join('')+eq(72,1044,936,76,44,32)+extra(1134,72,936)+`<div class="in8">${foot()}</div>`;
const face=[400,600,700,800].map(w=>`@font-face{font-family:OS;font-weight:${w};src:url(img/he${w}.woff2);unicode-range:U+0590-05FF,U+FB1D-FB4F}@font-face{font-family:OS;font-weight:${w};src:url(img/la${w}.woff2);unicode-range:U+0000-00FF,U+2000-206F}`).join('');
const css=face+`*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:OS;background:#010D2B;color:#fff}
.bg{position:absolute;inset:0;background:url(img/satin-blue.jpg) 0 0/1512px auto}.abs{position:absolute}
.gf{padding:4px;border-radius:var(--r);background:linear-gradient(180deg,#F3D172,#DCA041 50%,#9F6D24);box-shadow:0 3px 5px #010D2B,0 12px 20px 3px #010D2B,0 20px 36px 6px #010D2B}.gf>*{border-radius:calc(var(--r) - 4px)}
.im{width:100%;height:100%;background-size:cover}.goldline{background:linear-gradient(90deg,#9F6D24,#F3D172,#DCA041,#F3D172,#9F6D24)}.goldline.v{background:linear-gradient(180deg,#9F6D24,#F3D172,#DCA041,#F3D172,#9F6D24)}
.gold{background:url(img/gold-strip.png) 0 50%/2300px 100%;-webkit-background-clip:text;color:transparent;line-height:1.28;font-weight:700}
.brand{display:flex;align-items:center;gap:20px}.logo{width:100%;height:100%;background:url(img/logo.png) center/100%}
.tx b{display:block;font-weight:700;line-height:1.2}.tx span{display:block;text-wrap:balance;font-weight:600;line-height:1.3;margin-top:3px}
.ni{flex:none;display:flex;align-items:center;gap:8px;text-align:start}.ni small{font-size:17px;font-weight:700;line-height:1;width:11px;text-align:center}.ic{flex:none;display:block}.ct{padding:12px 12px 12px;border-top:3px solid #DCA041;height:186px}.ct .tx{margin-top:6px}.mt b{white-space:nowrap}.mt .tx{text-shadow:0 0 3px #010D2B,0 0 9px #010D2B,0 0 18px #010D2B}.mt .ic,.mt small{filter:drop-shadow(0 0 2px #010D2B) drop-shadow(0 0 6px #010D2B)}.mt{display:flex;justify-content:center;align-items:center;gap:10px}.ln{padding:0 16px}.ls{box-shadow:0 5px 10px #010D2B}.eq{width:100%;height:100%;background:linear-gradient(180deg,#042551,#010D2B);display:flex;align-items:center;justify-content:space-between;padding:0 18px}.num{flex:none;border-radius:50%;background:url(img/gold-strip.png) 50%/cover;color:#042551;font-weight:800;display:grid;place-items:center;line-height:1;border:2px solid #9F6D24}
.cap{height:100%;display:flex;flex-direction:column;background:#042551;overflow:hidden}.cap .im{flex:1;height:auto}
.navy{width:100%;height:100%;background:#042551;display:flex;align-items:center}
.ln{display:flex;align-items:center;gap:18px}.ln b{font-size:29px;font-weight:700;width:320px}.ln span{font-size:25px;font-weight:600}
.ring{width:184px;height:184px;border-radius:50%;margin:0 auto 8px;padding:8px;background:url(img/gold-strip.png) 50%/cover;box-shadow:0 4px 6px #010D2B,0 14px 22px 3px #010D2B,0 22px 38px 6px #010D2B}.ring div{width:100%;height:100%;border-radius:50%;border:3px solid #042551}
.strip{height:100%;display:flex;flex-direction:column;overflow:hidden;background:#042551}.st{height:252px;padding:16px 10px;text-align:center;border-top:3px solid #DCA041;display:flex;flex-direction:column;align-items:center;gap:8px}.st b{font-size:26px;line-height:1.15}.st span{font-size:21px;font-weight:600;line-height:1.28}
.band{position:relative;height:100%;overflow:hidden;background:#042551}.band>div:first-child{position:absolute;left:0;top:0;bottom:0;width:252px;border-right:4px solid #DCA041}.band i{position:absolute;left:240px;top:0;bottom:0;width:201px;background:linear-gradient(90deg,#04255100,#042551)}.band section{position:absolute;right:20px;top:0;bottom:0;display:flex;align-items:center;gap:18px}.band{position:relative;height:100%;overflow:hidden;background:#042551}.band>div:first-child{position:absolute;left:0;top:0;bottom:0;width:252px;border-right:4px solid #DCA041}.band i{position:absolute;left:240px;top:0;bottom:0;width:201px;background:linear-gradient(90deg,#04255100,#042551)}.band section{position:absolute;right:20px;top:0;bottom:0;display:flex;align-items:center;gap:18px}.card .tx{margin-top:-4px}.card .tx span{margin-top:0}.card{width:100%;height:100%;background:#F3F2EE;display:flex;align-items:center;gap:18px;padding:0 20px}
.app{left:54px;bottom:42px;width:214px;height:78px;background:#000;border:2px solid #fff;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:12px;color:#fff}.app span{display:block;font-size:14px;line-height:1.2}.app b{font-size:26px;line-height:1.1;font-weight:600}
.bar{left:288px;right:54px;bottom:42px;height:78px;border-radius:40px;background:url(img/gold-strip.png) 50%/cover;color:#042551;font-size:35px;font-weight:700;display:grid;place-items:center}
.half .app{left:516px;width:190px}.half .app b{font-size:23px}.half .app span{font-size:12px}.half .bar{left:720px;right:36px;font-size:29px}.in8 .app{left:72px;bottom:76px}.in8 .bar{left:306px;right:72px;bottom:76px}`;
(async()=>{const b=await chromium.launch();for(const [n,h] of Object.entries(V)){const f=`${__dirname}/${n}.html`;fs.writeFileSync(f,`<!DOCTYPE html><html lang="he" dir="rtl"><meta charset="utf-8"><style>${css}</style><body>${h}</body></html>`);const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
const o=await p.evaluate(()=>[...document.querySelectorAll('.card,.cap,.navy,.eq')].filter(e=>e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1).map(e=>e.innerText));if(o.length)console.log(n,'overflow',o);
await p.screenshot({path:`${__dirname}/out/${n}.png`});await p.close()}await b.close()})()
