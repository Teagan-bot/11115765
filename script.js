const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* BEARS (drawn in SVG) */
$$('.bear').forEach(b=>b.innerHTML=`<svg viewBox="0 0 130 150" role="img" aria-label="Hiking bear"><rect x="18" y="68" width="35" height="55" rx="14" fill="#2e8b5a" stroke="#D4AF37" stroke-width="3"/><g fill="#a9714b"><circle cx="42" cy="22" r="14"/><circle cx="90" cy="22" r="14"/><circle cx="66" cy="45" r="34"/><ellipse cx="66" cy="102" rx="31" ry="34"/><ellipse cx="50" cy="137" rx="15" ry="10"/><ellipse cx="84" cy="137" rx="15" ry="10"/><rect class="arm" x="86" y="78" width="36" height="16" rx="8"/></g><ellipse cx="66" cy="56" rx="17" ry="12" fill="#f1d5b5"/><path d="M45 75L55 122" stroke="#1B6545" stroke-width="8"/><g fill="#24150d"><circle cx="54" cy="40" r="4"/><circle cx="78" cy="40" r="4"/><ellipse cx="66" cy="51" rx="6" ry="4"/></g><path d="M58 60q8 7 16 0" fill="none" stroke="#24150d" stroke-width="2"/></svg>`);

/* REPLACE GIFS: drop images/gifs/<name>.gif and it replaces the built-in art.
   Names: hiking-bear butterfly balloons cake characters flowers teddy-cake bear-goodbye hearts stars confetti */
$$('[data-gif]').forEach(el=>{const i=new Image();i.alt='';i.onload=()=>el.replaceChildren(i);i.src=`images/gifs/${el.dataset.gif}.gif`});

/* CAKE */
const xs=[150,180,210,240,270];
$('#cake').innerHTML=`<svg viewBox="0 0 420 390" role="img" aria-label="Pink strawberry birthday cake">
<ellipse cx="210" cy="355" rx="190" ry="24" fill="#D4AF37"/><ellipse cx="210" cy="349" rx="175" ry="18" fill="#FFFDF5"/>
<rect x="65" y="235" width="290" height="112" rx="22" fill="#f5a9bc"/><rect x="110" y="150" width="200" height="95" rx="18" fill="#f9bfce"/>
${[[110,150,200],[65,235,290]].map(([x,y,w])=>Array.from({length:w/25|0},(_,i)=>`<circle cx="${x+17+i*25}" cy="${y+5}" r="${14+i%2*4}" fill="#fffaf2"/>`).join('')).join('')}
${Array.from({length:17},(_,i)=>`<circle cx="${77+i*16.6}" cy="338" r="6" fill="#EACB79" stroke="#b8901f"/>`).join('')}
${Array.from({length:40},(_,i)=>`<rect x="${80+i*67%260}" y="${265+i*29%55}" width="9" height="3" rx="1.5" fill="${i%2?'#D4AF37':'#d94f7b'}" transform="rotate(${i*47} ${80+i*67%260} ${265+i*29%55})"/>`).join('')}
${[85,130,290,335,135,285].map((x,i)=>`<g transform="translate(${x} ${i<4?222:140})"><path d="M0 20C-25 0-12-18 0-9C12-18 25 0 0 20Z" fill="#d7264c"/><path d="M-10-10L0-6L10-10L0-16Z" fill="#2e8b5a"/><path d="M-6 0h1M5 3h1M-1 8h1" stroke="#ffe08a" stroke-width="3"/></g>`).join('')}
${xs.map((x,i)=>`<rect x="${x-4}" y="100" width="8" height="46" rx="3" fill="${i%2?'#EACB79':'#fff'}"/><path class="flame" d="M${x} 72Q${x+13} 92 ${x} 98Q${x-13} 92 ${x} 72" fill="#ffb629"/><path class="smoke" d="M${x} 96q-12-14 0-27t0-30"/>`).join('')}
<text x="210" y="205" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="30" fill="#8a6510">Happy Birthday</text>
<text x="210" y="30" text-anchor="middle" font-size="26">✨👑✨</text></svg>`;

/* PARTICLES: ambient gold dust + bursts */
const cv=$('#fx'),cx=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let P=[];
const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();addEventListener('resize',size);
function add(t,x,y,vx,vy,life){P.push({t,x,y,vx,vy,life,c:['#D4AF37','#EACB79','#f5a9bc','#FFFDF5'][Math.random()*4|0]})}
function burst(t,n){if(calm)n=8;for(let i=0;i<n;i++)add(t,innerWidth/2,innerHeight*.55,(Math.random()-.5)*14,-Math.random()*13,150)}
if(!calm)setInterval(()=>add('✦',Math.random()*innerWidth,innerHeight,0,-.6-Math.random(),500),300);
(function draw(){cx.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.life-->0);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.life<200&&p.t!='✦'){p.vy+=.22;p.vx*=.98}cx.fillStyle=p.c;cx.globalAlpha=Math.min(1,p.life/40);cx.font='14px serif';if(p.t)cx.fillText(p.t,p.x,p.y);else cx.fillRect(p.x,p.y,8,5)}requestAnimationFrame(draw)})();

/* MUSIC: tries on load; if the browser blocks it, starts on the first tap or key */
const song=$('#song'),play=$('#play');let fade;song.volume=.5;
const events=['click','pointerup','touchend','keydown'];
function autoStart(e){if(e&&e.target.closest&&e.target.closest('#music'))return;song.play().then(started).catch(()=>{})}
function started(){events.forEach(n=>removeEventListener(n,autoStart,true));play.textContent='🎵 Pause'}
events.forEach(n=>addEventListener(n,autoStart,true));autoStart();
play.onclick=()=>{events.forEach(n=>removeEventListener(n,autoStart,true));clearInterval(fade);if(song.paused){song.volume=0;song.play().then(()=>{play.textContent='🎵 Pause';fade=setInterval(()=>{const t=+$('#vol').value;song.volume=Math.min(t,song.volume+.05);if(song.volume>=t)clearInterval(fade)},80)}).catch(()=>play.textContent='🎵 No audio file')}else{song.pause();play.textContent='🎵 Play'}};
$('#vol').oninput=e=>{clearInterval(fade);song.volume=e.target.value};

/* OPEN, SCROLL, REPLAY */
let ac;const audio=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
const go=s=>$(s).scrollIntoView({behavior:'smooth'});
$('#open').onclick=()=>{audio();burst('✦',80);setTimeout(()=>go('#party'),500)};
$('#next').onclick=()=>go('#gallery');
$('#replay').onclick=()=>{reset();go('#home');};
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('on')),{threshold:.15});$$('.reveal').forEach(e=>io.observe(e));

/* WISH, COUNTDOWN, BLOW */
const wish=$('#wish'),status=$('#status');let timers=[],stream,raf,ready=false,session=0;
const later=(f,ms)=>timers.push(setTimeout(f,ms));
function stopMic(){cancelAnimationFrame(raf);stream&&stream.getTracks().forEach(t=>t.stop());stream=null}
function reset(){session++;timers.forEach(clearTimeout);stopMic();ready=false;wish.classList.remove('dim','out');status.className='';status.textContent='';$('#make').hidden=false;$('#blowbox').hidden=true;$('#secret').hidden=true;$('#mic').disabled=false}
$('#reset').onclick=reset;
$('#make').onclick=()=>{audio();$('#make').hidden=true;wish.classList.add('dim');burst('✨',30);status.textContent='Think of something your heart truly wishes for...';
 [3,2,1].forEach((n,i)=>later(()=>{status.className='count';status.textContent=n},3000+i*1000));
 later(()=>{status.className='';status.textContent='NOW BLOW YOUR CANDLES! 🎂';$('#blowbox').hidden=false;ready=true},6000)};
function chime(){const a=audio();[523,659,784,1047].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.16;o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+1);o.connect(g).connect(a.destination);o.start(t);o.stop(t+1)})}
function blowOut(){if(!ready)return;ready=false;stopMic();wish.classList.add('out');$('#blowbox').hidden=true;status.textContent='';chime();burst('',180);burst('💗',25);burst('✦',50);later(()=>{$('#secret').hidden=false},1600)}
$('#blow').onclick=blowOut;
$('#mic').onclick=async()=>{const mine=session;$('#mic').disabled=true;
 try{const s=await navigator.mediaDevices.getUserMedia({audio:{noiseSuppression:false,echoCancellation:false}});
  if(mine!==session||!ready){s.getTracks().forEach(t=>t.stop());return}
  stream=s;const a=audio(),an=a.createAnalyser();an.fftSize=1024;a.createMediaStreamSource(s).connect(an);
  const d=new Uint8Array(an.frequencyBinCount);let hits=0;status.textContent='Listening... blow gently into the mic 🌬️';
  (function listen(){an.getByteFrequencyData(d);const low=d.slice(1,20).reduce((x,y)=>x+y)/19;hits=low>170?hits+1:Math.max(0,hits-1);hits>12?blowOut():raf=requestAnimationFrame(listen)})();
 }catch(e){status.textContent="The microphone isn't available. Tap “Blow out the candles” instead 💗"}};

/* GALLERY: REPLACE PHOTOS with images/gallery/1.jpg ... 8.jpg */
let cur=0;const box=$('#box');
const imgs=Array.from({length:8},(_,i)=>{const b=document.createElement('button'),m=new Image();m.alt='Adventure photo '+(i+1);m.onerror=()=>{m.onerror=null;m.src=`images/gallery/${i+1}.svg`};m.src=`images/gallery/${i+1}.jpg`;b.append(m);b.onclick=()=>{show(i);box.showModal()};$('#photos').append(b);return m});
function show(i){cur=(i+8)%8;box.querySelector('img').src=imgs[cur].src;box.querySelector('img').alt=imgs[cur].alt}
$('#lp').onclick=()=>show(cur-1);$('#ln').onclick=()=>show(cur+1);$('#lx').onclick=()=>box.close();
box.onkeydown=e=>{if(e.key=='ArrowLeft')show(cur-1);if(e.key=='ArrowRight')show(cur+1)};

/* QUOTES */
const Q=["Life is a journey. Make every step an adventure.","The mountains are calling, and there's always another trail to explore.","Collect moments, not just destinations.","May your dreams be bigger than mountains and your adventures never-ending.","Not all who wander are lost; some are simply finding their next adventure."];
let q=0,qt;const quote=$('#quote');quote.textContent=Q[0];
function turn(n){q=(q+n+Q.length)%Q.length;quote.style.opacity=0;setTimeout(()=>{quote.textContent=Q[q];quote.style.opacity=1},400);clearInterval(qt);qt=setInterval(()=>turn(1),7000)}
$('#nextq').onclick=()=>turn(1);$('#prevq').onclick=()=>turn(-1);qt=setInterval(()=>turn(1),7000);

/* LOADING SCREEN (closes after 6s even if a file is slow) */
const done=()=>$('#loader').classList.add('done');
document.readyState=='complete'?done():addEventListener('load',()=>setTimeout(done,600));setTimeout(done,6000);
/* BACK TO TOP */
addEventListener('scroll',()=>{$('#top').hidden=scrollY<500},{passive:true});

/* ALBUM: finds album/1.jpg (or .mp4) up to 40 automatically */
function addMedia(el,n){el.style.order=n;$('#media').append(el);$('#empty').hidden=true}
for(let n=1;n<=40;n++){
 const i=new Image();i.alt='Album photo '+n;i.onload=()=>{const b=document.createElement('button');b.append(i);b.onclick=()=>{$('#view img').src=i.src;$('#view').showModal()};addMedia(b,n)};i.src=`album/${n}.jpg`;
 const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.onloadedmetadata=()=>addMedia(v,n);
 let resume=false;v.onplay=()=>{if(!song.paused){resume=true;song.pause()}};v.onpause=v.onended=()=>{if(resume){resume=false;song.play()}};v.src=`album/${n}.mp4`;
}
