/* GT ProDash landing hero: one gold trade through one day, in a scene that dresses itself for the season.
   Which look shows (Malaysia date, every year):
     Christmas 1-30 Dec, New Year 31 Dec - 4 Jan, Black Friday (day after the 4th Thursday of November) to Sunday, Cyber Monday + Tuesday.
     Black Friday and Cyber Monday only show while an offer is running. On any other day a running offer gives the Sale look.
   To see a look on any day, open the page with ?season=xmas | ny | bf | cyber | sale | none
   To force one for everybody, write its name in FORCE. */
(()=>{
const FORCE='';
const $=(s,r=document)=>r.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let SM=innerWidth<861,seen=true,OFFER=null;
const NIGHT=['#0c1c3f','#2f62ad'];
const SEASONS={
 xmas:{name:'Christmas',icon:'ph-snowflake',greet:'Merry Christmas',line:'Tap the lights, and slide the day to see the snow settle.',day:['#cfe0f1','#e4eef9'],ngt:['#24477c','#34609d'],sky:NIGHT,roof:'#c23b43'},
 ny:{name:'New Year',icon:'ph-confetti',greet:'Happy New Year',line:'Fireworks start at dark. Tap the sky for your own.',day:['#a9d3a0','#7cbb79'],ngt:['#16325f','#10264a'],sky:['#081531','#24508f'],roof:'#e0704f'},
 bf:{name:'Black Friday',icon:'ph-tag',greet:'Black Friday',line:'',start:22.6,day:['#b4bac6','#8b92a1'],ngt:['#23252d','#191a20'],sky:['#060709','#2b2f3a'],roof:'#2a2d36'},
 cyber:{name:'Cyber Monday',icon:'ph-cursor-click',greet:'Cyber Monday',line:'',start:22.6,day:['#9fd8d4','#6fbfc0'],ngt:['#0c4560','#0a3650'],sky:['#04182c','#0f7d96'],roof:'#1f7f96'},
 sale:{name:'Any sale',icon:'ph-percent',greet:'Sale is on',line:'',day:['#a9d3a0','#7cbb79'],ngt:['#16325f','#10264a'],sky:NIGHT,roof:'#ff6d4d'},
 none:{name:'Normal days',icon:'ph-clock',greet:'',line:'',day:['#a9d3a0','#7cbb79'],ngt:['#16325f','#10264a'],sky:NIGHT,roof:'#e0704f'}};
const SK=Object.keys(SEASONS);
function bySeasonDate(){const d=new Date(Date.now()+8*36e5),y=d.getUTCFullYear(),n=(d.getUTCMonth()+1)*100+d.getUTCDate(),thu=22+(4-new Date(Date.UTC(y,10,22)).getUTCDay()+7)%7;
 const day=Math.round((Date.UTC(y,d.getUTCMonth(),d.getUTCDate())-Date.UTC(y,10,thu+1))/864e5);
 if(n>=1231||n<=104)return'ny';if(day>=0&&day<3)return'bf';if(day===3||day===4)return'cyber';if(n>=1201)return'xmas';return'none'}
const ASK=new URLSearchParams(location.search).get('season');
function pick(){const w=SEASONS[ASK]?ASK:SEASONS[FORCE]?FORCE:'';if(w)return w;const s=bySeasonDate();if((s==='bf'||s==='cyber')&&!OFFER)return'none';return s==='none'&&OFFER?'sale':s}
let season=pick();
/* drawing helpers: each returns svg */
const G0=238; // where the house stands
const bulb=(x,y,c,r=4.5)=>`<g class="lt-on tap" style="--c:${c}"><circle class="halo" cx="${x}" cy="${y}" r="${r*3}"/><circle class="core" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r*2.6}" fill="transparent"/></g>`;
const flame=(x,y,s=1)=>`<g class="lt-on tap" style="--c:#ffb43d"><circle class="halo" cx="${x}" cy="${y-7*s}" r="${17*s}"/><path class="core fl" d="M${x} ${y-17*s}C${x+8*s} ${y-8*s} ${x+6*s} ${y} ${x} ${y}S${x-8*s} ${y-8*s} ${x} ${y-17*s}Z"/><circle cx="${x}" cy="${y-4*s}" r="${17*s}" fill="transparent"/></g>`;
const COL=['#ffd34f','#ff5a4f','#5fd4ff','#7be08c'];
function pine(x,y,h,bulbs){const w=h*.62;let s=`<rect x="${x-h*.045}" y="${y-h*.14}" width="${h*.09}" height="${h*.15}" fill="#6b4630"/>`;
 [[0,.42,.5],[.24,.68,.76],[.46,.9,1]].forEach((t,i)=>{const a=y-h+t[0]*h,b=y-h+t[1]*h,q=w*t[2]/2;s+=`<path d="M${x} ${a}L${x+q} ${b}Q${x} ${b+h*.06} ${x-q} ${b}Z" fill="var(--pine)"/><path d="M${x} ${a}L${x+q*.42} ${a+(b-a)*.42}Q${x+q*.15} ${a+(b-a)*.34} ${x} ${a+(b-a)*.5}T${x-q*.42} ${a+(b-a)*.42}Z" fill="#fff" opacity=".92"/>`});
 if(bulbs){[[-.1,.36],[.09,.33],[-.17,.62],[.02,.56],[.18,.6],[-.24,.85],[-.07,.8],[.11,.84],[.26,.86]].forEach((b,i)=>s+=bulb(x+b[0]*h*.62*1.5,y-h+b[1]*h,COL[i%4],3.6));s+=`<path class="star" transform="translate(${x} ${y-h})" d="M0-12L3-4L12-4L5 1L8 10L0 5L-8 10L-5 1L-12-4L-3-4Z" fill="#ffd34f"/>`}
 return s}
const tree=(x,y,r)=>`<rect x="${x-3}" y="${y-r*1.1}" width="6" height="${r*1.1}" fill="#6b4630"/><circle cx="${x}" cy="${y-r*1.7}" r="${r}" fill="var(--pine)"/>`;
const tag=(x,y,s,c)=>`<g class="swing tap lt-on tag" style="--c:${c};transform-origin:${x}px ${y}px"><path d="M${x} ${y}v${12*s}" stroke="#d9dde6" stroke-width="1.5"/><g transform="translate(${x} ${y+12*s}) scale(${s})"><path class="core" d="M-13 9L-4 0H4L13 9V40H-13Z"/><circle cy="6" r="2.6" fill="#191a20"/><text y="31" font-size="19" font-weight="800" text-anchor="middle" fill="#12274d">%</text></g></g>`;
const sign=(t,bg,c)=>`<rect x="649" y="${G0-93}" width="142" height="22" rx="3" fill="${bg}"/><text x="720" y="${G0-77}" font-size="15" font-weight="800" text-anchor="middle" fill="${c}">${t}</text>`;
const awning=(a,c)=>[...Array(10)].map((_,i)=>`<path d="M${650+i*14} ${G0-71}h14v11a7 7 0 0 1-14 0z" fill="${i%2?a:c}"/>`).join('');
const drone=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="drone tap lt-on" style="--c:#5fe3f0"><path d="M-26-6H26M-26-6v-6M26-6v-6" stroke="#dff6fb" stroke-width="3.5" stroke-linecap="round"/><path class="rotor" d="M-40-13H-12M12-13H40" stroke="#dff6fb" stroke-width="2.5" stroke-linecap="round"/><rect x="-13" y="-12" width="26" height="14" rx="6" fill="#dff6fb"/><circle class="core" cy="-5" r="3.4"/><g class="parcel"><path d="M-8 2v8M8 2v8" stroke="#dff6fb" stroke-width="1.5"/><rect x="-13" y="10" width="26" height="20" rx="2" fill="#ffb27a"/><path d="M0 10v20" stroke="#ff6d4d" stroke-width="4"/></g><rect x="-42" y="-20" width="84" height="54" fill="transparent"/></g></g>`;
const balloon=(x,y,c,gx)=>`<g class="swing tap lt-on pop" style="--c:${c};transform-origin:${gx}px ${G0+4}px"><path d="M${x} ${y+22}Q${x} ${(y+G0)/2+20} ${gx} ${G0+4}" stroke="var(--fg)" stroke-width="1.2" fill="none" opacity=".55"/><path class="core" d="M${x} ${y-22}c14 0 20 11 20 21 0 12-11 20-17 22l2 4h-10l2-4c-6-2-17-10-17-22 0-10 6-21 20-21z"/><path d="M${x-10} ${y-6}q1-8 8-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
function house(k){const y=G0,s=[];
 s.push(`<rect x="767" y="${y-138}" width="15" height="40" fill="var(--wall)"/><rect x="655" y="${y-90}" width="130" height="92" fill="var(--wall)"/><path d="M638 ${y-86}L720 ${y-150}L802 ${y-86}Z" fill="var(--roof)"/>`);
 s.push(`<rect x="706" y="${y-46}" width="28" height="48" rx="2" fill="var(--door)"/><circle cx="729" cy="${y-22}" r="1.8" fill="#ffd34f"/>`);
 [[668,'var(--win)'],[746,'var(--bed)']].forEach(w=>s.push(`<rect x="${w[0]}" y="${y-70}" width="26" height="26" rx="2" fill="${w[1]}"/><path d="M${w[0]+13} ${y-70}v26M${w[0]} ${y-57}h26" stroke="var(--wall)" stroke-width="2.5"/>`));
 s.push(`<g id="zz" fill="var(--fg)"><text x="790" y="${y-66}" font-size="15">z</text><text x="802" y="${y-80}" font-size="20">z</text><text x="817" y="${y-97}" font-size="26">z</text></g>`);return s.join('')}
function scene(){const k=season,y=G0;let back='',front='';
 if(k==='xmas'){back=pine(596,y+4,104,true)+pine(850,y+4,128,true)+pine(548,y+3,58)+pine(905,y+2,70)+pine(1130,y,84)+pine(1190,y-4,60);
  front=`<path d="M632 ${y-84}Q640 ${y-96} 650 ${y-98}L720 ${y-156}L790 ${y-98}Q802 ${y-96} 808 ${y-84}Q796 ${y-78} 786 ${y-84}Q772 ${y-90} 760 ${y-104}L720 ${y-138}L680 ${y-104}Q668 ${y-88} 654 ${y-84}Q642 ${y-78} 632 ${y-84}Z" fill="#fff"/><path d="M764 ${y-140}q10-8 21 0v5h-21z" fill="#fff"/>`+
  [0,1,2,3,4,5,6,7,8,9].map(i=>bulb(658+i*13.8,y-80+Math.sin(i/9*Math.PI*3)**2*7,COL[i%4],3.8)).join('')+
  `<circle cx="720" cy="${y-30}" r="8" fill="none" stroke="#2c8a55" stroke-width="4.5"/><circle cx="720" cy="${y-22}" r="2.6" fill="#ff5a4f"/>`+
  `<g id="snowman" class="tap"><circle cx="640" cy="${y+4}" r="14" fill="#fff"/><circle cx="640" cy="${y-16}" r="10" fill="#fff"/><path d="M632 ${y-26}h16M635 ${y-26}v-9h10v9z" fill="#12274d" stroke="#12274d" stroke-width="2.5"/><path d="M640 ${y-16}l9 2-9 2z" fill="#ff8a3d"/><circle cx="637" cy="${y-19}" r="1.3" fill="#12274d"/><circle cx="643" cy="${y-19}" r="1.3" fill="#12274d"/><path d="M631 ${y-9}q9 5 18 0" stroke="#ff5a4f" stroke-width="4" fill="none"/></g>`+
  `<g id="gift" class="tap" role="button" tabindex="0" aria-label="Open the gift"><rect x="796" y="${y-18}" width="30" height="24" rx="2" fill="#ff5a4f"/><rect x="792" y="${y-24}" width="38" height="9" rx="2" fill="#ff7a6d"/><path d="M811 ${y-24}v30" stroke="#ffd34f" stroke-width="5"/><path d="M811 ${y-24}q-14-14-14-4t14 4q14-14 14-4t-14 4" fill="none" stroke="#ffd34f" stroke-width="3.5"/></g>`}
 else if(k==='bf'){back=`<defs><linearGradient id="bmg" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${y}" y2="30"><stop stop-color="#ffe2b8"/><stop offset="1" stop-color="#ffe2b8" stop-opacity="0"/></linearGradient></defs><g class="beam" style="transform-origin:560px ${y}px"><path d="M556 ${y}L500-60H640Z" fill="url(#bmg)"/></g><g class="beam b2" style="transform-origin:880px ${y}px"><path d="M876 ${y}L800-60H940Z" fill="url(#bmg)"/></g>`+tree(1130,y,26);
  front=`<path d="M560 ${y+4}V${y-118}M880 ${y+4}V${y-118}" stroke="#5a5f6d" stroke-width="5" stroke-linecap="round"/><path d="M560 ${y-116}Q606 ${y-88} 650 ${y-92}M790 ${y-92}Q834 ${y-88} 880 ${y-116}" stroke="#d9dde6" stroke-width="2" fill="none"/>`+sign('BLACK FRIDAY','#08090c','#ff8a6d')+awning('#fff','#ff6d4d')+
  tag(582,y-104,1,'#ffd34f')+tag(622,y-93,1,'#ff8a6d')+tag(818,y-93,1,'#ff8a6d')+tag(858,y-104,1,'#ffd34f')+
  [[604,'#ff6d4d'],[630,'#ffd34f'],[812,'#ffd34f'],[838,'#ff6d4d']].map(q=>`<rect x="${q[0]-10}" y="${y-18}" width="20" height="24" rx="2" fill="${q[1]}"/><path d="M${q[0]-5} ${y-18}v-5a5 5 0 0 1 10 0v5" stroke="#d9dde6" stroke-width="2" fill="none"/>`).join('')}
 else if(k==='cyber'){back=`<g fill="var(--fg)" class="px">`+[[470,40],[548,96],[640,30],[800,58],[905,22],[960,104],[1010,60],[1120,90],[330,70],[230,110],[1230,40]].map((q,i)=>`<rect x="${q[0]}" y="${q[1]}" width="${i%3?5:8}" height="${i%3?5:8}"/>`).join('')+`</g>`+tree(1130,y,26);
  front=`<path d="M690 ${y-124}v-20" stroke="var(--door)" stroke-width="4"/><path d="M676 ${y-158}a18 18 0 0 0 26 22z" fill="#dff6fb"/><path class="wifi" d="M700 ${y-160}a10 10 0 0 1 8 8M702 ${y-169}a19 19 0 0 1 15 15" stroke="#5fe3f0" stroke-width="3" fill="none" stroke-linecap="round"/>`+sign('CYBER MONDAY','#04182c','#5fe3f0')+
  [668,746].map(x=>`<rect x="${x-3}" y="${y-66}" width="32" height="24" rx="2" fill="#04182c"/><path d="M${x+1} ${y-48}l7-6 6 3 11-11" stroke="#5fe3f0" stroke-width="2.4" fill="none"/>`).join('')+
  `<path d="M536 ${y+6}H590L600 ${y-2}H655M785 ${y-2}H838L848 ${y+6}H906" stroke="#5fe3f0" stroke-width="2" fill="none" opacity=".7"/>`+[536,590,628,812,848,906].map((x,i)=>bulb(x,[y+6,y+6,y-2,y-2,y+6,y+6][i],'#5fe3f0',4)).join('')+drone(590,y-112,1)+drone(832,y-128,.8)}
 else if(k==='sale'){const F=(a,c,n)=>[...Array(n)].map((_,i)=>{const t=(i+.5)/n,x=a[0]+(c[0]-a[0])*t,q=a[1]+(c[1]-a[1])*t+Math.sin(t*Math.PI)*16;return`<path d="M${x-7} ${q}h14l-7 14z" fill="${COL[i%4]}"/>`}).join('');back=tree(1130,y,26);
  front=`<path d="M556 ${y+4}V${y-112}M884 ${y+4}V${y-112}" stroke="#8a6330" stroke-width="5" stroke-linecap="round"/><path d="M556 ${y-110}Q604 ${y-64} 652 ${y-88}M788 ${y-88}Q836 ${y-64} 884 ${y-110}" stroke="#fff" stroke-width="1.6" fill="none"/>`+F([556,y-110],[652,y-88],6)+F([788,y-88],[884,y-110],6)+sign('SALE','#ff6d4d','#12274d')+awning('#fff','#ffd34f')+
  balloon(596,y-54,'#ff5a4f',612)+balloon(628,y-44,'#ffd34f',614)+balloon(812,y-46,'#5fd4ff',826)+balloon(842,y-58,'#7be08c',828)}
 else{back=tree(590,y+3,28)+tree(560,y+3,18)+tree(860,y+3,32)+tree(1130,y,26);
  if(k==='ny')front=`<path d="M688 ${y-132}v-22M752 ${y-132}v-22" stroke="var(--door)" stroke-width="3"/>`+`<text class="yr" x="720" y="${y-152}" text-anchor="middle" font-size="46" font-weight="800">${new Date(Date.now()+8*36e5+20*864e5).getUTCFullYear()}</text>`}
 $('#scene').innerHTML=`<path d="M0 218C180 150 330 172 480 202S760 134 930 178S1260 140 1440 202V600H0Z" fill="var(--h1)"/>${back.includes('var(--h1)')?back:''}<path d="M0 250C240 216 430 236 720 ${y}S1200 208 1440 246V600H0Z" fill="var(--h2)"/>${back.includes('var(--h1)')?'':back}<g id="home">${house(k)}${front}</g>`;
 greet();$('#knob').className='ph-fill '+SEASONS[k].icon;if(k==='xmas'&&!OFFER){const g=$('#gift');if(g)g.remove()}
 $('.c-hero').dataset.season=k;parts=[];day();}
function greet(){const S=SEASONS[season],g=$('#greet'),line=OFFER?OFFER.text:S.line;g.hidden=!(S.greet||OFFER);if(g.hidden)return;
 $('i',g).className='ph-fill '+S.icon;$('b',g).textContent=season==='sale'&&OFFER?OFFER.label:S.greet||OFFER.label;$('small',g).firstChild.textContent=line+' ';}
/* ---------- particles ---------- */
let parts=[],wind=0,last=0,nextFw=0,NOW=17;
const cvs=$('#fx'),fxc=cvs.getContext('2d');let FW=0,FH=0;
function fsize(){const r=cvs.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);FW=r.width;FH=r.height;cvs.width=FW*d;cvs.height=FH*d;fxc.setTransform(d,0,0,d,0,0)}
const rnd=(a,b)=>a+Math.random()*(b-a);
function drift(k){const top=FH*Math.random();
 if(k==='xmas')return{k:'snow',x:rnd(0,FW),y:top,r:rnd(1.2,4.2),v:rnd(18,58),a:rnd(0,6)};
 if(k==='bf')return{k:'conf',x:rnd(0,FW),y:top,r:rnd(3,5),v:rnd(20,44),a:rnd(0,6),c:rnd(0,1)>.5?'#ffd34f':'#ff8a6d'};
 if(k==='cyber')return{k:'px',x:rnd(0,FW),y:top,r:rnd(2,4.5),v:rnd(-46,-16),a:rnd(0,6)};
 if(k==='sale')return{k:'conf',x:rnd(0,FW),y:top,r:rnd(3,5.5),v:rnd(20,40),a:rnd(0,6),c:COL[Math.floor(rnd(0,4))]};
 return{k:'fly',x:rnd(0,FW),y:rnd(FH*.4,FH*.8),r:rnd(1.2,2.6),v:rnd(-10,-3),a:rnd(0,6)}}
const want=()=>season==='xmas'?Math.min(150,FW/8):season==='bf'?22:season==='cyber'?46:season==='sale'?34:season==='ny'?0:18;
const BC={xmas:['#fff','#dff0ff','#ffd34f'],ny:['#ffd34f','#ff6d4d','#5fd4ff','#fff','#ff9db0'],bf:['#ffd34f','#ff6d4d','#fff'],cyber:['#5fe3f0','#fff','#ffb27a'],sale:['#ffd34f','#ff5a4f','#5fd4ff','#7be08c'],none:['#ffd34f','#fff']};
function burst(x,y,big){if(calm)return;const c=BC[season],one=c[Math.floor(Math.random()*c.length)],n=big?64:34,sp=big?rnd(150,220):130;for(let i=0;i<n;i++){const a=i/n*6.283+rnd(-.05,.05),v=sp*rnd(.55,1);parts.push({k:'sp',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,d:rnd(.55,.95),c:season==='ny'&&i%3?one:c[i%c.length],r:big?2.4:2})}}
function rocket(x,y){parts.push({k:'rk',x:x+rnd(-40,40),y:FH*.72,ty:y,x1:x,c:'#ffe9b0'})}
function frame(t){requestAnimationFrame(frame);if(!seen||document.hidden)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;fxc.clearRect(0,0,FW,FH);wind*=.97;
 const n=want(),amb=parts.filter(p=>'snow conf px fly'.includes(p.k)).length;for(let i=amb;i<n;i++)parts.push(drift(season));
 if(season==='ny'&&NOW>20.4&&t>nextFw){rocket(rnd(FW*.12,FW*.9),rnd(FH*.1,FH*.36));nextFw=t+(NOW>23.6&&NOW<24.6?320:1300)}
 parts=parts.filter(p=>{
  if(p.k==='sp'){p.l-=dt*p.d;p.vx*=.975;p.vy=p.vy*.975+dt*60;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l<=0)return false;fxc.globalAlpha=Math.min(1,p.l*1.6);fxc.fillStyle=p.c;fxc.beginPath();fxc.arc(p.x,p.y,p.r,0,7);fxc.fill();return true}
  if(p.k==='rk'){p.y-=dt*520;p.x+=(p.x1-p.x)*dt*3;fxc.globalAlpha=.9;fxc.strokeStyle=p.c;fxc.lineWidth=2;fxc.beginPath();fxc.moveTo(p.x,p.y);fxc.lineTo(p.x,p.y+18);fxc.stroke();if(p.y<=p.ty){burst(p.x,p.y,true);return false}return true}
  p.a+=dt;p.y+=p.v*dt;p.x+=(Math.sin(p.a*1.3)*10+wind*(p.r||1)*9)*dt;if(p.y>FH+8)p.y=-8;if(p.y<-8)p.y=FH*(p.k==='px'?1:.8);if(p.x>FW+8)p.x=-8;if(p.x<-8)p.x=FW+8;
  if(p.k==='snow'){fxc.globalAlpha=.55+p.r*.1;fxc.fillStyle='#fff';fxc.beginPath();fxc.arc(p.x,p.y,p.r,0,7);fxc.fill()}
  else if(p.k==='conf'){fxc.globalAlpha=.9;fxc.fillStyle=p.c;fxc.save();fxc.translate(p.x,p.y);fxc.rotate(p.a*.7);fxc.scale(1,Math.cos(p.a*1.8));fxc.fillRect(-p.r,-p.r*.7,p.r*2,p.r*1.4);fxc.restore()}
  else if(p.k==='px'){fxc.globalAlpha=.25+.5*Math.abs(Math.sin(p.a));fxc.fillStyle='#8ff0fa';fxc.fillRect(Math.round(p.x),Math.round(p.y),p.r,p.r)}
  else if(NOW>19.5){fxc.globalAlpha=.35+.6*Math.abs(Math.sin(p.a*1.6));fxc.fillStyle='#ffdf8a';fxc.beginPath();fxc.arc(p.x,p.y,p.r,0,7);fxc.fill()}
  return true});fxc.globalAlpha=1}
/* ---------- the day ---------- */
const DAY=[[8,2000],[9.2,2002.6],[10.5,2005],[12,2003.6],[14,2004.4],[16,2006.6],[18.3,2009],[20,2008],[21.5,2009.2],[21.7,2012.6],[22.4,2011.2],[23.7,2014],[26,2012.8],[28.9,2015],[29,2015]];
const EV=[[8,'Buy 0.10 gold at 2000.00. Stop 1997.00.'],[10.5,'Break-even: stop moved to 2000.06.'],[16,'London opens. Trailing is on.'],[18.3,'Auto claim: 0.05 lot closed, +$45.'],[21.25,'US news in 15 minutes.'],[21.7,'Price jumped. Stop is now 2010.10.'],[23.7,'Stop raised to 2011.50.'],[28.9,'Closed before swap. Day total +$120.']];
const hx=(a,i)=>parseInt(a.substr(i,2),16);
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(hx(a,i)*(1-t)+hx(b,i)*t).toString(16).padStart(2,'0')).join('');
const at=(A,t)=>{const i=A.findIndex(a=>a[0]>=t);if(i<=0)return[A[Math.max(i,0)],A[Math.max(i,0)],0];return[A[i-1],A[i],(t-A[i-1][0])/(A[i][0]-A[i-1][0])]};
const pAt=t=>{const[a,b,f]=at(DAY,t);return a[1]+(b[1]-a[1])*f};
const sAt=t=>{let s=1997;for(let u=8;u<=t+.001;u+=.1){const p=pAt(u);if(u>=10.5)s=Math.max(s,2000.06);if(u>=16)s=Math.max(s,p-2.5)}return s};
let shown=-1,wasT=17;
function day(){
  const t=+$('#cTime').value,sec=$('.c-hero'),S=SEASONS[season],st=sec.style,cold=season==='xmas';NOW=t;
  const SKY=[[8,'#ffd3a6',cold?'#ffc9b8':'#ff9e7a'],[12,'#8fd0ff','#d8f0ff'],[16.5,cold?'#9fcdf2':'#7cc0f5',cold?'#ffe3d3':'#ffd9b0'],[17.7,'#f6b9a4','#ffdca8'],[19.2,'#f58a6c','#ffc27a'],[21,mix(S.sky[0],S.sky[1],.45),mix(S.sky[1],'#ff9a6b',.5)],[23,...S.sky],[27.5,...S.sky],[29,mix(S.sky[1],'#8fb6e8',.45),'#ffb890']];
  const[a,b,f]=at(SKY,t);st.setProperty('--s1',mix(a[1],b[1],f));st.setProperty('--s2',mix(a[2],b[2],f));
  const dark=t>20.2,n=Math.max(0,Math.min(1,(t-18.4)/2.2));st.setProperty('--fg',dark?'#fff':'#12274d');st.setProperty('--lit',n.toFixed(2));
  st.setProperty('--h1',mix(S.day[0],S.ngt[0],n));st.setProperty('--h2',mix(S.day[1],S.ngt[1],n));st.setProperty('--wall',mix('#fff3e2','#7f97bd',n));st.setProperty('--roof',mix(S.roof,'#1b2f55',n*.55));st.setProperty('--pine',mix('#2f8a5b','#1a5a4a',n));st.setProperty('--door',mix('#7a4a34','#4a3440',n));
  const lamp=mix('#a8c9e6','#ffd876',n),asleep=t>=23.5&&t<28.6;st.setProperty('--win',t>=23.2&&t<28.6?'#24406f':lamp);st.setProperty('--bed',asleep?'#24406f':lamp);const z=$('#zz');if(z)z.style.display=asleep?'':'none';
  st.setProperty('--orb',dark?'#eef4ff':t<11?'#fff3d6':'#fff8c9');const o=$('#cOrb'),u=dark?(t-20.2)/8.8:(t-8)/12.2;o.style.left=(SM?83:47+u*10)+'%';o.style.top=SM?(season==='none'?'165px':'245px'):46-Math.sin(u*Math.PI)*24+'%';o.classList.toggle('full',dark);
  const h=Math.floor(t)%24,m=Math.floor(t%1*60+.001);$('#cClock').textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
  $('#cSess').textContent=t<16?'Tokyo is open':t<21?'London is open':t<25?'London and New York are open':'New York is open';
  const lots=t>=18.3?.05:.1,p=pAt(t),tot=(p-2000)*lots*100+(t>=18.3?45:0);$('#cPl').textContent=(tot<0?'-$':'+$')+Math.abs(tot).toFixed(0);
  const s=$('#cSvg'),w=s.clientWidth||380,H=s.clientHeight||150,X=v=>(v-8)/21*w,Y=v=>H-6-(v-1996)/20*(H-12);let P='',Q='';for(let v=8;v<=t+.001;v+=.15){P+=(P?'L':'M')+X(v).toFixed(1)+' '+Y(pAt(v)).toFixed(1);Q+=(Q?'L':'M')+X(v).toFixed(1)+' '+Y(sAt(v)).toFixed(1)}
  s.innerHTML=`<line x1="0" x2="${w}" y1="${Y(2000)}" y2="${Y(2000)}" stroke="#a9bfdf" stroke-dasharray="4 5"/><path d="${Q}" fill="none" stroke="#ff6d4d" stroke-width="4"/><path d="${P}" fill="none" stroke="#12274d" stroke-width="4" stroke-linejoin="round"/><circle cx="${X(t)}" cy="${Y(p)}" r="6" fill="#12274d"/><text x="${w}" y="${Y(2000)+17}" text-anchor="end" font-size="13" fill="#4e6588">Entry, with the stop in orange</text>`;
  const c=EV.filter(e=>e[0]<=t+.02).length;if(c!==shown){shown=c;$('#cMsgs').innerHTML=EV.slice(0,c).reverse().slice(0,4).map(e=>`<div><span>${e[1]}</span><time>${String(Math.floor(e[0])%24).padStart(2,'0')}:${String(Math.round(e[0]%1*60)).padStart(2,'0')}</time></div>`).join('')}
  $('#knob').style.left=`calc(${(t-8)/21*100}% - ${(t-8)/21*44}px)`;
  // Christmas: snow settles on the phone card as the hours pass, and the auto claim leaves a gift
  const cap=$('#cap');cap.style.display=season==='xmas'?'':'none';if(season==='xmas'){const cw=cap.clientWidth||400,d=5+(t-8)/21*17,k=9;let q=`M0 30`;for(let i=0;i<=k;i++){const x=i/k*cw;q+=i?`Q${x-cw/k/2} ${30-d-(i%2?5:1)} ${x} ${30-d*.86}`:`Q-3 ${30-d*.5} 10 ${30-d*.8}`}q+=`Q${cw+3} ${30-d*.4} ${cw} 30`;q+=`L${cw} ${30+d*.7}`;for(let i=k-1;i>=0;i--){const x=i/k*cw;q+=`Q${x+cw/k/2} ${30+d*(i%3?.55:.95)} ${x} 30`}cap.innerHTML=`<path d="${q}Z" fill="#dfeaf6"/>`}
  const g=$('#gift');if(g)g.classList.toggle('in',t>=18.3);
  if(t>=18.3&&wasT<18.3&&t-wasT<1){const r=$('.phone').getBoundingClientRect(),q=cvs.getBoundingClientRect();burst(r.left-q.left+r.width/2,r.top-q.top+20)}wasT=t;
}
$('#cBars').innerHTML=[['Tokyo',8,17,0],['London',16,25,22],['New York',21,29,44]].map(s=>`<span style="left:${(s[1]-8)/21*100}%;width:${(s[2]-s[1])/21*100}%;top:${s[3]}px">${s[0]}</span>`).join('');
let auto=!calm;$('#cTime').addEventListener('input',()=>{auto=false;day()});$('#cTime').addEventListener('pointerdown',()=>auto=false);
setInterval(()=>{if(auto&&seen&&!document.hidden){const r=$('#cTime');r.value=+r.value+.03;day();if(+r.value>=24.5)auto=false}},70);
/* taps: lights go off and on, tags and balloons pop, the gift opens, the sky answers */
{const hero=$('.c-hero'),spot=e=>{const r=cvs.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const open=()=>{if(!OFFER)return;const r=$('#gift').getBoundingClientRect(),q=cvs.getBoundingClientRect();burst(r.left-q.left+r.width/2,r.top-q.top,true);if(window.DN.onGift)window.DN.onGift()};
 hero.addEventListener('click',e=>{if(e.target.closest('a,button,input,.phone,.c-side'))return;if(e.target.closest('#gift'))return open();const l=e.target.closest('.lt-on');if(l){l.classList.toggle('off');const[x,y]=spot(e);if(!l.classList.contains('off'))burst(x,y);return}const[x,y]=spot(e);if(season==='ny')rocket(x,Math.min(y,FH*.5));else burst(x,y,true);if(season==='xmas')wind=x<FW/2?2.4:-2.4});
 hero.addEventListener('keydown',e=>{if(e.target.id==='gift'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open()}});
 let px=null;hero.addEventListener('pointermove',e=>{if(px!==null)wind=Math.max(-3,Math.min(3,wind+(e.clientX-px)*.012));px=e.clientX},{passive:true});}

/* ---------- the page talks to the scene here ---------- */
window.DN={
 // o = null, or {label, code, text}: the offer that is running now
 offer(o){const was=season,had=!!OFFER;OFFER=o;season=pick();if(season!==was||had!==!!o){if(season!==was&&SEASONS[season].start&&auto)$('#cTime').value=SEASONS[season].start;scene()}else greet()},
 season:()=>season,dates:bySeasonDate,seasons:SK};
new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe($('.c-hero'));
$('#cTime').value=SEASONS[season].start||17;
fsize();scene();if(!calm)requestAnimationFrame(frame);
addEventListener('resize',()=>{SM=innerWidth<861;fsize();day()});
})();
