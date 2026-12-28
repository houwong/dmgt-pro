/* GT ProDash: the 2027 film in the hero. The visitor slides 2026 to 2027 and the film starts at the fireworks.
   It turns itself on and off by Malaysia date (FROM to UNTIL). To see it on any other day open the page with ?film=1 */
(()=>{
const FROM=Date.parse('2027-01-01T00:00:00+08:00'),UNTIL=Date.parse('2027-02-01T00:00:00+08:00');
const now=Date.now(),ask=new URLSearchParams(location.search).get('film');
if(ask!=='1'&&(ask==='0'||now<FROM||now>=UNTIL))return;
const $=s=>document.querySelector(s),hero=$('.c-hero'),f=$('.film'),v=$('.film video'),r=$('.ft input'),head=$('.fh'),seg=document.querySelectorAll('.film-seg button');
const S=s=>{f.dataset.state=s;const p=$('.fpause'),on=s==='playing';p.innerHTML=`<i class="ph-fill ${s==='ended'?'ph-arrow-counter-clockwise':on?'ph-pause':'ph-play'}"></i>`;p.setAttribute('aria-label',s==='ended'?'Play again':on?'Pause':'Play')};
const P=p=>f.style.setProperty('--p',p),say=t=>{head.innerHTML=t};
/* Safari and every iPhone browser only play a video in pieces (byte ranges), which the host does not send, so there the whole small file is fetched first */
const apple=navigator.vendor==='Apple Computer, Inc.';let ready=null;
const load=()=>{if(ready)return ready;const u='img/film-2027-'+(matchMedia('(max-width:860px)').matches?'tall':'wide')+'.mp4';v.preload='auto';
 if(!apple){v.src=u;v.load();return ready=Promise.resolve()}
 return ready=fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.blob()}).then(b=>{v.src=URL.createObjectURL(b.type==='video/mp4'?b:new Blob([b],{type:'video/mp4'}));v.load()}).catch(e=>{ready=null;throw e})};
const view=k=>{hero.dataset.film=k;seg.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===k)));if(k!=='film'&&!v.paused)v.pause();dispatchEvent(new Event('resize'))};
function go(){if(f.dataset.state!=='idle')return;const got=load();f.classList.remove('back');P(1);r.value=100;say('It’s 2027<br>already');S('loading');
 const start=()=>{v.muted=false;return v.play().catch(()=>{v.muted=true;return v.play()}).then(snd)};
 (v.getAttribute('src')?start():got.then(start)).catch(()=>{v.pause();reset()})}
function reset(){f.classList.remove('held');P(0);r.value=0;say('Slide to<br>start 2027');S('idle')}
function snd(){$('.fsound').innerHTML=`<i class="ph-fill ${v.muted?'ph-speaker-slash':'ph-speaker-high'}"></i>`;$('.fsound').setAttribute('aria-label',v.muted?'Sound on':'Sound off')}
const flip=()=>{if(v.ended){v.currentTime=0;v.play()}else v.paused?v.play():v.pause()};
const warm=()=>{load().catch(()=>{})};
r.addEventListener('pointerdown',()=>{warm();f.classList.remove('back');f.classList.add('held')});
r.addEventListener('focus',warm);
r.addEventListener('input',()=>{f.classList.add('held');f.classList.remove('back');P(r.value/100)});
r.addEventListener('change',()=>{if(r.value>=88)return go();f.classList.add('back');P(0);r.value=0;f.classList.remove('held');say('It slipped.<br>Once more')});
v.addEventListener('playing',()=>S('playing'));v.addEventListener('pause',()=>{if(!v.ended&&f.dataset.state==='playing')S('paused')});v.addEventListener('ended',()=>S('ended'));v.addEventListener('volumechange',snd);
v.addEventListener('click',()=>{flip();f.classList.add('show');clearTimeout(f._t);f._t=setTimeout(()=>f.classList.remove('show'),1800)});
$('.fplay').addEventListener('click',go);$('.fpause').addEventListener('click',flip);$('.fsound').addEventListener('click',()=>{v.muted=!v.muted});
$('.ffull').addEventListener('click',()=>{if(v.requestFullscreen)v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()});
seg.forEach(b=>b.addEventListener('click',()=>view(b.dataset.view)));
$('#cTime').addEventListener('pointerdown',()=>view('day'));$('#cTime').addEventListener('keydown',()=>view('day'));
new IntersectionObserver(e=>{if(apple&&e[0].isIntersecting)warm();if(!e[0].isIntersecting&&!v.paused&&!document.fullscreenElement)v.pause()}).observe(f);
$('#heroSub').textContent='Start 2027 with a panel that looks after your open gold trades in MetaTrader 5. Play the film, or slide through one day below.';
reset();snd();view('film');
})();
