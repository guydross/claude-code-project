const {chromium}=require('playwright'),fs=require('fs');fs.mkdirSync(__dirname+'/out',{recursive:true});
// name, plain information, photo
const P=[['מנעול חכם','קוד כניסה למתווכים, בלי החלפת צילינדר','lock'],['חשמל חכם לתריסים','סגירה ואוורור מרחוק, גם כשהדירה ריקה','shutter'],['דוד ותאורה חכמים','חיסכון בחשמל בין שוכר לשוכר','boiler'],['גופי תאורה','הדירה מוארת ומוכנה להצגה לשוכרים','lights'],['וילונות','מוסיפים חמימות לדירה','curtain']];
const box=(x,y,w,h,inner,cls='',r=24)=>`<div class="gf abs ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--r:${r}px">${inner}</div>`;
const img=(f,p='50% 50%')=>`<div class="im" style="background-image:url(img/${f}.jpg);background-position:${p}"></div>`;
const at=(x,y,w,s,extra='')=>`<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;${extra}">${s}</div>`;
const brand=(right,y,s=112,cls='gold')=>`<div class="abs brand" style="right:${right}px;top:${y}px"><div class="gf" style="width:${s}px;height:${s}px;--r:22px"><div class="logo"></div></div><div class="${cls}" style="font-size:${s*.42}px;font-weight:700">דייר ישראלי</div></div>`;
const G=(t,s)=>`<div class="gold" style="font-size:${s}px">${t}</div>`,W=(t,s,c='#fff')=>`<div style="font-size:${s}px;font-weight:700;color:${c};line-height:1.2">${t}</div>`;
const txt=(i,a,b,c='#fff')=>`<div class="tx" style="color:${c}"><b style="font-size:${a}px">${P[i][0]}</b><span style="font-size:${b}px">${P[i][1]}</span></div>`;
const app=`<svg width="32" height="38" viewBox="0 0 384 512"><path fill="#fff" d="M318.700 268.700c-.2-36.700 16.400-64.400 50-84.800-18.800-26.900-47.200-41.700-84.700-44.600-35.500-2.800-74.300 20.700-88.500 20.700-15 0-49.400-19.700-76.400-19.700C63.300 141.200 4 184.800 4 273.500q0 39.300 14.400 81.200c12.800 36.700 59 126.700 107.200 125.200 25.200-.6 43-17.900 75.800-17.900 31.800 0 48.300 17.900 76.400 17.900 48.600-.7 90.400-82.500 102.600-119.300-65.200-30.700-61.700-90-61.700-91.900zm-56.600-164.200c27.300-32.400 24.800-61.900 24-72.500-24.100 1.400-52 16.400-67.900 34.900-17.500 19.800-27.800 44.300-25.600 71.900 26.100 2 49.900-11.400 69.500-34.300z"/></svg><div><span>Download on the</span><b>App Store</b></div>`;
const foot=(cls='')=>`<div class="abs app" dir="ltr">${app}</div><div class="abs bar ${cls}" dir="ltr">DAYARIL.CO.IL</div>`;
const num=(n,s=54)=>`<div class="num" style="width:${s}px;height:${s}px;font-size:${s*.55}px">${n}</div>`;
const bg=(flip='')=>`<div class="bg" style="transform:${flip||'none'}"></div>`;
const V={};
// 1 photo mosaic
V['1-פסיפס']=bg()+brand(54,40)+at(54,166,972,W('חבילת דירה להשקעה',62)+G('מה שאנחנו צריכים, מתי שאנחנו רוצים',42))+
 [[546,318,480,440,0],[54,318,480,440,1],[710,770,316,424,2],[382,770,316,424,3],[54,770,316,424,4]].map(([x,y,w,h,i])=>box(x,y,w,h,`<div class="cap">${img(P[i][2],i==1?'0 50%':'50% 50%')}${txt(i,w>400?36:29,w>400?25:22)}</div>`)).join('')+foot();
// 2 full-bleed photo with satin panel
V['2-תמונה-מלאה']=`<div class="abs" style="inset:0 0 560px 0;background:url(img/room-curtain.jpg) 50% 22%/cover"></div>`+
 `<div class="abs" style="left:0;right:0;top:690px;bottom:0;overflow:hidden">${`<div class="bg" style="inset:auto 0 0 0;height:1350px;transform:rotate(180deg)"></div>`}</div><div class="abs goldline" style="left:0;right:0;top:686px;height:6px"></div>`+
 box(700,40,340,150,`<div class="navy" style="gap:16px;padding:0 16px"><div class="gf" style="width:112px;height:112px;--r:20px;flex:none"><div class="logo"></div></div><div class="gold" style="font-size:33px;line-height:1.15">דייר<br>ישראלי</div></div>`)+
 at(54,712,972,W('חבילת דירה להשקעה',62)+G('הפתרונות החכמים של היום בסטנדרט השירות של פעם',38))+
 `<div class="abs" style="left:54px;right:54px;top:858px;height:322px;display:flex;flex-direction:column;justify-content:space-between">${P.map((p,i)=>`<div class="ln">${num(i+1,48)}<b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>`+foot();
// 3 floor plan
const co=(x,y,i,w=290)=>at(x,y,w,`<div style="display:flex;gap:14px;align-items:flex-start">${num(i+1,58)}${txt(i,31,23)}</div>`);
V['3-תוכנית-דירה']=bg('scaleX(-1)')+brand(54,40)+at(54,166,972,W('חבילת דירה להשקעה',62)+G('המקום שאנחנו בוחרים את מה שמתאים לנו,<br>מתי שנוח לנו ואיך שאנחנו רוצים',37))+
`<svg class="abs" style="left:54px;top:366px" width="972" height="826" viewBox="0 0 972 826" fill="none"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="972" y2="826"><stop stop-color="#F3D172"/><stop offset=".5" stop-color="#DCA041"/><stop offset="1" stop-color="#F3D172"/></linearGradient></defs><rect x="6" y="6" width="960" height="814" fill="#042551"/><g stroke="url(#g)" stroke-width="11" stroke-linecap="square"><path d="M6 6H966V380M966 500V820H6V6M500 6V350M500 440V480H400V820M6 480H290M380 480H400M500 330H966M400 560H690M800 560H966"/></g><path d="M966 380H852A114 114 0 0 0 966 494" stroke="#F3D172" stroke-width="4"/></svg>`+
box(578,396,418,164,img('shutter','0 45%'),'',14)+co(578,572,1,418)+box(84,396,446,300,img('curtain','50% 40%'),'',14)+co(84,712,4,446)+co(580,750,0,318)+box(84,872,346,190,img('boiler'),'',14)+co(84,1074,2,346)+box(480,950,236,212,img('lights'),'',14)+co(730,962,3,270)+foot();
// 4 catalogue zigzag on light paper
V['4-קטלוג']=`<div class="abs" style="inset:0;background:#F3F2EE"></div><div class="abs" style="left:0;right:0;top:0;height:306px;overflow:hidden"><div class="bg" style="inset:0 0 auto 0;height:1350px"></div></div><div class="abs goldline" style="left:0;right:0;top:302px;height:6px"></div>`+brand(54,34,104)+at(54,150,972,W('חבילת דירה להשקעה',60)+G('המקום בו השירות הוא המהות',42))+
 P.map((p,i)=>{const y=330+i*175,l=i%2;return box(l?54:626,y,400,163,i==2?`<div style="height:100%;background:#fff url(img/boiler.jpg) 50%/auto 112% no-repeat"></div>`:img(p[2],i==1?'50% 30%':i==0?'50% 38%':'50% 45%'),'',18)+at(l?478:54,y,548,`<div style="height:163px;display:flex;align-items:center;gap:20px;${l?'':'justify-content:flex-start;'}">${num(i+1,62)}${txt(i,37,26,'#042551')}</div>`)}).join('')+foot();
// 5 medallions around the logo
const md=(x,y,i,p='50% 50%')=>at(x,y,300,`<div class="ring"><div style="background:url(img/${P[i][2]}.jpg) ${p}/cover"></div></div>${txt(i,31,22)}`,'text-align:center');
V['5-מדליונים']=bg('scaleY(-1)')+at(54,40,972,W('חבילת דירה להשקעה',64)+G('שלנו, בשבילנו',58),'text-align:center')+
 md(726,250,0)+md(54,250,1,'12% 50%')+md(726,770,4)+md(54,770,3)+
 at(390,276,300,`<div class="gf" style="width:240px;height:240px;--r:40px;margin:0 auto"><div class="logo" style="border-radius:37px"></div></div><div class="gold" style="font-size:44px;margin-top:12px">דייר ישראלי</div>`,'text-align:center')+md(390,680,2)+foot();
// 6 five tall strips
V['6-רצועות']=bg('rotate(180deg)')+brand(54,40)+at(54,166,972,W('חבילת דירה להשקעה',62)+G('מה שאנחנו צריכים, מתי שאנחנו רוצים',42))+
 `<div class="abs" style="left:54px;top:320px;width:972px;height:872px;display:flex;gap:12px">${P.map((p,i)=>`<div class="gf" style="flex:1;--r:20px"><div class="strip">${i==2?'<div style="height:250px;background:#fff url(img/boiler.jpg) 50%/170% auto no-repeat"></div><div style="flex:1;border-top:3px solid #DCA041;background:url(img/lights2.jpg) 53% 50%/cover"></div>':`<div style="flex:1;background:url(img/${['lock','shutter','','lights','room-curtain'][i]}.jpg) ${['38% 50%','20% 50%','','49% 50%','48% 40%'][i]}/cover"></div>`}<div class="st">${num(i+1,46)}<b>${p[0]}</b><span>${p[1]}</span></div></div></div>`).join('')}</div>`+foot();
// 7 split: open door beside a list
V['7-מתווך-בדלת']=`<div class="abs" style="left:0;top:0;width:500px;height:640px;background:url(img/agent.jpg) 74% 0/cover"></div><div class="abs" style="left:0;top:640px;width:500px;height:710px;background:url(img/room.jpg) 38% 50%/cover"></div><div class="abs goldline" style="left:0;width:500px;top:637px;height:6px"></div><div class="abs" style="left:500px;right:0;top:0;bottom:0;overflow:hidden"><div class="bg" style="inset:0 0 0 -500px"></div></div><div class="abs goldline v" style="left:497px;top:0;bottom:0;width:6px"></div>`+brand(40,40,104)+
 at(536,164,504,W('חבילת דירה<br>להשקעה',62)+`<div style="height:8px"></div>`+G('המקום שמחבר, היחיד שמשלב את כל סוגי הספקים וכל בעלי המקצוע בצורה שמתאימה לנו, הדיירים',28))+
 `<div class="abs" style="left:536px;top:496px;width:504px;height:690px;display:flex;flex-direction:column;justify-content:space-between">${P.map((p,i)=>`<div class="gf" style="height:128px;--r:18px"><div class="card">${num(i+1,58)}${txt(i,31,22.5,'#042551')}</div></div>`).join('')}</div>`+`<div class="half">${foot()}</div>`;
// 8 gold satin frame with navy centre
V['8-זהב']=`<div class="abs" style="inset:0;background:url(img/goldsatin.jpg) 50% 40%/cover"></div><div class="abs" style="left:48px;right:48px;top:48px;bottom:48px;border-radius:34px;overflow:hidden;box-shadow:0 0 0 3px #9F6D24,0 14px 40px #010D2B"><div class="bg" style="transform:scaleX(-1)"></div></div>`+brand(92,82,112)+
 at(92,210,896,W('חבילת דירה להשקעה',64)+G('הפתרונות החכמים של היום<br>בסטנדרט השירות של פעם',45))+box(92,432,896,330,img('room-light','50% 30%'))+
 `<div class="abs" style="left:92px;top:784px;width:896px;height:370px;display:flex;flex-wrap:wrap;gap:12px">${P.map((p,i)=>`<div class="gf" style="--r:16px;height:${i<2?116:115}px;width:${i==4?896:442}px"><div class="card" style="padding:0 12px;gap:10px;${i==4?'justify-content:center':''}">${num(i+1,48)}${txt(i,28,i==4?24:20,'#042551')}</div></div>`).join('')}</div><div class="in8">${foot()}</div>`;
const face=[400,600,700,800].map(w=>`@font-face{font-family:OS;font-weight:${w};src:url(img/he${w}.woff2);unicode-range:U+0590-05FF,U+FB1D-FB4F}@font-face{font-family:OS;font-weight:${w};src:url(img/la${w}.woff2);unicode-range:U+0000-00FF,U+2000-206F}`).join('');
const css=face+`*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:OS;background:#010D2B;color:#fff}
.bg{position:absolute;inset:0;background:url(img/blue.png) 0 0/100% 100%}.abs{position:absolute}
.gf{padding:3px;border-radius:var(--r);background:linear-gradient(180deg,#F3D172,#DCA041 50%,#9F6D24);box-shadow:0 8px 20px #010D2B88}.gf>*{border-radius:calc(var(--r) - 3px)}
.im{width:100%;height:100%;background-size:cover}.goldline{background:linear-gradient(90deg,#9F6D24,#F3D172,#DCA041,#F3D172,#9F6D24)}.goldline.v{background:linear-gradient(180deg,#9F6D24,#F3D172,#DCA041,#F3D172,#9F6D24)}
.gold{background:url(img/gold.png) 30% 50%/1300px 100%;-webkit-background-clip:text;color:transparent;line-height:1.28;font-weight:700}
.brand{display:flex;align-items:center;gap:20px}.logo{width:100%;height:100%;background:url(img/logo.png) center/100%}
.tx b{display:block;font-weight:700;line-height:1.2}.tx span{display:block;text-wrap:balance;font-weight:600;line-height:1.3;margin-top:3px}
.num{flex:none;border-radius:50%;background:url(img/gold.png) 50%/cover;color:#042551;font-weight:800;display:grid;place-items:center;line-height:1;border:2px solid #9F6D24}
.cap{height:100%;display:flex;flex-direction:column;background:#042551;overflow:hidden}.cap .im{flex:1;height:auto}.cap .tx{padding:12px 18px 16px;border-top:3px solid #DCA041;min-height:118px}
.navy{width:100%;height:100%;background:#042551;display:flex;align-items:center}
.ln{display:flex;align-items:center;gap:18px}.ln b{font-size:31px;font-weight:700;width:300px}.ln span{font-size:25px;font-weight:600}
.ring{width:262px;height:262px;border-radius:50%;margin:0 auto 12px;padding:9px;background:url(img/gold.png) 50%/cover;box-shadow:0 10px 24px #010D2B}.ring div{width:100%;height:100%;border-radius:50%;border:3px solid #042551}
.strip{height:100%;display:flex;flex-direction:column;overflow:hidden;background:#042551}.st{height:252px;padding:16px 10px;text-align:center;border-top:3px solid #DCA041;display:flex;flex-direction:column;align-items:center;gap:8px}.st b{font-size:26px;line-height:1.15}.st span{font-size:21px;font-weight:600;line-height:1.28}
.card{width:100%;height:100%;background:#F3F2EE;display:flex;align-items:center;gap:18px;padding:0 20px}
.app{left:54px;bottom:42px;width:214px;height:78px;background:#000;border:2px solid #fff;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:12px;color:#fff}.app span{display:block;font-size:14px;line-height:1.2}.app b{font-size:26px;line-height:1.1;font-weight:600}
.bar{left:288px;right:54px;bottom:42px;height:78px;border-radius:40px;background:url(img/gold.png) 50%/cover;color:#042551;font-size:35px;font-weight:700;display:grid;place-items:center}
.half .app{left:536px;width:190px}.half .app b{font-size:23px}.half .app span{font-size:12px}.half .bar{left:740px;right:40px;font-size:29px}.in8 .app{left:92px;bottom:88px}.in8 .bar{left:326px;right:92px;bottom:88px}`;
(async()=>{const b=await chromium.launch();for(const [n,h] of Object.entries(V)){const f=`${__dirname}/${n}.html`;fs.writeFileSync(f,`<!DOCTYPE html><html lang="he" dir="rtl"><meta charset="utf-8"><style>${css}</style><body>${h}</body></html>`);const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
const o=await p.evaluate(()=>[...document.querySelectorAll('.card,.cap,.st,.strip')].filter(e=>e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1).map(e=>e.innerText));if(o.length)console.log(n,'overflow',o);
await p.screenshot({path:`${__dirname}/out/${n}.png`});await p.close()}await b.close()})()
