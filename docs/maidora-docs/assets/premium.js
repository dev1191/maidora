/* Maidora premium kit — icons, chrome, micro-interactions. No dependencies. */
(function(){
const P={
home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
calendar:'<rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
calplus:'<rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M12 13v5M9.5 15.5h5"/>',
box:'<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20c0-2.8-1.6-5-4-5.8"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
chevr:'<path d="m9 6 6 6-6 6"/>',chevl:'<path d="m15 6-6 6 6 6"/>',chevd:'<path d="m6 9 6 6 6-6"/>',
back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/>',
sparkles:'<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9L11 3Z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z"/>',
check:'<path d="M5 12.5 10 17 19 7"/>',
checkc:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/>',
phone:'<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.5 1.5C10.5 20.5 3.5 13.5 3.5 5.5A1.5 1.5 0 0 1 5 4Z"/>',
msg:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5H9l-5 4V5.5Z"/>',
share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10Z"/>',
sliders:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8S10.5 3.5 8 4.5 9 8 12 8Zm0 0s1.5-4.5 4-3.5S15 8 12 8Z"/>',
tag:'<path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
wallet:'<path d="M19 7V5.5A1.5 1.5 0 0 0 17.5 4h-12A2.5 2.5 0 0 0 3 6.5v11A2.5 2.5 0 0 0 5.5 20h14a1.5 1.5 0 0 0 1.5-1.5v-10A1.5 1.5 0 0 0 19.5 7H5.5"/><circle cx="16.5" cy="13.5" r="1.3"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
alert:'<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',
upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
download:'<path d="M12 4v12M7 11l5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
file:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8l-5-5Z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h5"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/>',
logout:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12.5A1.5 1.5 0 0 0 8.5 21h7a1.5 1.5 0 0 0 1.5-1.5L18 7M9 7V4h6v3"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
nav:'<path d="M3 11 21 3l-8 18-2-8-8-2Z"/>',
send:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z"/>',
image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
briefcase:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
trend:'<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
award:'<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
zap:'<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
power:'<path d="M12 3v9M6.3 6.3a8 8 0 1 0 11.4 0"/>',
lock:'<rect x="4" y="10.5" width="16" height="10.5" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m14 6 4 4"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8"/>',
refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
utensils:'<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 21V3c-2.2 1-3.5 3.5-3.5 7v3H17"/>',
bath:'<path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-3ZM6 12V5.5A2.5 2.5 0 0 1 10.5 4M7 20l-1 2M17 20l1 2"/>',
sofa:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3v-5ZM5 18v2M19 18v2"/>',
truck:'<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
brush:'<path d="M18 3 9.5 11.5M13 7l4 4"/><path d="M9.5 11.5c-3 0-5 2-5 5 0 1.5-1 2.5-1.5 3.5 4 .5 8-.5 8.5-4.5"/>',
drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/>',
siren:'<path d="M6 18v-6a6 6 0 0 1 12 0v6"/><path d="M4 18h16v3H4zM12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4"/>',
pause:'<path d="M8 5v14M16 5v14"/>',
map:'<path d="M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5L9 4ZM9 4v13.5M15 6.5V20"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
car:'<path d="M5 17h14v-5l-2-5H7l-2 5v5ZM5 12h14"/><circle cx="8" cy="17" r="1.5"/><circle cx="16" cy="17" r="1.5"/>',
more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
bank:'<path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l7-7"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/>',
percent:'<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z"/>',
sunset:'<path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 4v5M4.9 10.9l1.4 1.4M19.1 10.9l-1.4 1.4M9 7l3-3 3 3"/>',
flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
crown:'<path d="m3 7 4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7Z"/>',
quote:'<path d="M7 7h4v5c0 2.5-1.5 4.5-4 5M15 7h4v5c0 2.5-1.5 4.5-4 5"/>',
locate:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>',
id:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.5-1.5 1.7-2.3 3-2.3s2.5.8 3 2.3M14 10h4M14 13.5h3"/>',
doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20c0 1-1 2-3 2h-3"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
play:'<path d="M7 4v16l13-8L7 4Z"/>',
coffee:'<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M12 2v3"/>',
cash:'<rect x="2" y="6" width="20" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/>',
hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v7M14 10.5V5.5a1.5 1.5 0 0 1 3 0V13M17 9.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L3.8 15.6a1.5 1.5 0 0 1 2.3-1.9L8 15.5"/>',
history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/>',
paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 3.5-6 6 0 1.5 1 2.5 2.5 2.5 1.3 0 2.2-.8 3.5-.8s2.2.8 3.5.8c1.5 0 2.5-1 2.5-2.5 0-2.5-3-6-6-6Z"/>'
};
window.MAIDORA_ICONS=P;
const svg=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(P[n]||'')+'</svg>';
function icons(root){root.querySelectorAll('[data-i]').forEach(el=>{if(!el.classList.contains('ic'))el.classList.add('ic');el.innerHTML=svg(el.dataset.i)})}

const SB_ICONS='<svg viewBox="0 0 24 24"><path d="M2 20h3v-4H2zM7 20h3v-7H7zM12 20h3V9h-3zM17 20h3V4h-3z" fill="currentColor"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M2 8.5a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16.3a4.6 4.6 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/></svg><svg viewBox="0 0 28 24" style="width:24px"><rect x="1" y="6" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.5"/><rect x="3" y="8" width="16" height="8" rx="2" fill="currentColor"/><path d="M25 10v4" stroke="currentColor" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></svg>';
const TABS={c:[['home','Home'],['calendar','Bookings'],['box','Packs'],['user','Account']],w:[['home','Home'],['briefcase','Jobs'],['wallet','Earnings'],['user','Profile']]};

const ROADS='<svg class="roads" viewBox="0 0 360 520" preserveAspectRatio="xMidYMid slice"><rect width="360" height="520" fill="#F1EDF4"/><g fill="#E7E2EC"><rect x="14" y="14" width="96" height="84" rx="12"/><rect x="146" y="14" width="88" height="84" rx="12"/><rect x="270" y="14" width="80" height="84" rx="12"/><rect x="14" y="140" width="96" height="100" rx="12"/><rect x="270" y="140" width="80" height="100" rx="12"/><rect x="14" y="282" width="96" height="92" rx="12"/><rect x="146" y="282" width="88" height="92" rx="12"/><rect x="270" y="282" width="80" height="92" rx="12"/><rect x="14" y="416" width="96" height="90" rx="12"/><rect x="270" y="416" width="80" height="90" rx="12"/></g><rect x="146" y="140" width="88" height="100" rx="14" fill="#DDEFE4"/><circle cx="175" cy="175" r="10" fill="#CBE6D5"/><circle cx="205" cy="205" r="14" fill="#CBE6D5"/><rect x="146" y="416" width="88" height="90" rx="14" fill="#DCE8F7"/><g stroke="#fff" fill="none" stroke-linecap="round"><path stroke-width="16" d="M-10 119H370M-10 261H370M-10 395H370M128 -10V530M252 -10V530"/><path stroke-width="7" d="M-10 330C80 300 160 360 370 320"/></g><g fill="#B9B0B7" font-family="Plus Jakarta Sans,sans-serif" font-size="9" font-weight="700" letter-spacing=".08em"><text x="20" y="114">27TH MAIN RD</text><text x="262" y="200" transform="rotate(90 262 200)">SECTOR 2</text></g></svg>';
function chrome(root){
  root.querySelectorAll('.map').forEach(m=>{if(!m.querySelector('svg.roads'))m.insertAdjacentHTML('afterbegin',ROADS)});
  root.querySelectorAll('.sb').forEach(el=>{if(!el.innerHTML.trim())el.innerHTML='<span>9:41</span><span class="sbi">'+SB_ICONS+'</span>'});
  root.querySelectorAll('nav.tabbar').forEach(el=>{
    const set=TABS[el.dataset.app||'c'],on=+(el.dataset.on||0);
    el.innerHTML=set.map((t,i)=>'<a class="'+(i===on?'on':'')+'"><span class="pill"><span class="ic">'+svg(t[0])+'</span></span>'+t[1]+'</a>').join('');
  });
  root.querySelectorAll('.stars').forEach(st=>{st.querySelectorAll('.ic').forEach((s,i)=>s.style.setProperty('--s',i))});
}

/* stagger index for .a elements inside each phone */
function stagger(ph){let i=0;ph.querySelectorAll('.a').forEach(el=>el.style.setProperty('--i',i++))}

/* confetti */
function confetti(ph){ph.querySelectorAll('.confetti').forEach(c=>{if(c.children.length)return;const cols=['#FF4081','#FFB020','#7A4FC2','#18845F','#3D63C9','#FF6FA0'];for(let k=0;k<34;k++){const i=document.createElement('i');i.style.left=(Math.random()*100)+'%';i.style.background=cols[k%cols.length];i.style.animationDelay=(.3+Math.random()*1.1)+'s';i.style.width=(5+Math.random()*6)+'px';i.style.borderRadius=Math.random()>.5?'50%':'2px';c.appendChild(i)}})}

/* count-up for [data-count] with Indian grouping */
const fmt=n=>Math.round(n).toLocaleString('en-IN');
function countUp(ph){ph.querySelectorAll('[data-count]').forEach(el=>{const to=parseFloat(el.dataset.count),dec=(el.dataset.count.split('.')[1]||'').length,pre=el.dataset.pre||'',suf=el.dataset.suf||'',t0=performance.now(),dur=1100;
  const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3),v=to*e;el.textContent=pre+(dec?v.toFixed(dec):fmt(v))+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}

function play(ph){ph.classList.remove('play');void ph.offsetWidth;ph.classList.add('play');confetti(ph);countUp(ph)}

/* live clocks: [data-timer="mm:ss"] counts down, [data-up="hh:mm:ss"] counts up */
function clocks(){
  document.querySelectorAll('[data-timer]').forEach(el=>{let [m,s]=el.dataset.timer.split(':').map(Number),t=m*60+s,start=t;setInterval(()=>{t=t>0?t-1:start;el.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')},1000)});
  document.querySelectorAll('[data-up]').forEach(el=>{let p=el.dataset.up.split(':').map(Number),t=p[0]*3600+p[1]*60+p[2];setInterval(()=>{t++;const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;el.textContent=[h,m,s].map(x=>String(x).padStart(2,'0')).join(':')},1000)});
}

/* micro-interactions: single pick groups, multi toggles, switches, stars */
function interact(){
  document.addEventListener('click',e=>{
    const t=e.target;
    const tg=t.closest('.tg');if(tg){tg.classList.toggle('on');return}
    const star=t.closest('.stars .ic');if(star){const all=[...star.parentNode.children],n=all.indexOf(star);all.forEach((s,i)=>s.classList.toggle('on',i<=n));return}
    const pick=t.closest('[data-pick] > *');
    if(pick&&!pick.classList.contains('off')){const g=pick.parentNode;if(g.dataset.pick==='multi'){pick.classList.toggle('on')}else{[...g.children].forEach(c=>c.classList.remove('on'));pick.classList.add('on')}return}
    const seg=t.closest('.seg > span');if(seg){[...seg.parentNode.children].forEach(c=>c.classList.remove('on'));seg.classList.add('on');return}
    const tab=t.closest('.tabbar a');if(tab){[...tab.parentNode.children].forEach(c=>c.classList.remove('on'));tab.classList.add('on')}
  });
}

document.addEventListener('DOMContentLoaded',()=>{
  icons(document);chrome(document);
  const phones=[...document.querySelectorAll('.phone')];
  phones.forEach(stagger);
  if(location.search.includes('static')){document.body.classList.add('static');phones.forEach(p=>p.classList.add('play'));return}
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){play(en.target);io.unobserve(en.target)}}),{threshold:.35});
  phones.forEach(p=>io.observe(p));
  phones.forEach(p=>p.addEventListener('dblclick',()=>play(p)));
  const rb=document.getElementById('replay');if(rb)rb.addEventListener('click',()=>phones.filter(p=>{const r=p.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}).forEach(play));
  clocks();interact();
});
})();
