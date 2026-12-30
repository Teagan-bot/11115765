
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* =========================
   GIF ANIMATIONS
========================= */
$$('[data-gif]').forEach(el => {
  const img = new Image();
  img.alt = '';
  img.onload = () => el.replaceChildren(img);
  img.src = `${el.dataset.gif}.gif`;
});

/* =========================
   BIRTHDAY CAKE
========================= */
const cake = $('#cake');

if (cake) {
  const xs = [150, 180, 210, 240, 270];

  cake.innerHTML = `
  <svg viewBox="0 0 420 390" role="img" aria-label="Pink strawberry birthday cake">
    <ellipse cx="210" cy="355" rx="190" ry="24" fill="#D4AF37"/>
    <ellipse cx="210" cy="349" rx="175" ry="18" fill="#FFFDF5"/>
    <rect x="65" y="235" width="290" height="112" rx="22" fill="#f5a9bc"/>
    <rect x="110" y="150" width="200" height="95" rx="18" fill="#f9bfce"/>

    ${[[110,150,200],[65,235,290]].map(([x,y,w]) =>
      Array.from({length:w/25|0},(_,i) =>
        `<circle cx="${x+17+i*25}" cy="${y+5}" r="${14+i%2*4}" fill="#fffaf2"/>`
      ).join('')
    ).join('')}

    ${Array.from({length:17},(_,i) =>
      `<circle cx="${77+i*16.6}" cy="338" r="6" fill="#EACB79" stroke="#b8901f"/>`
    ).join('')}

    ${Array.from({length:40},(_,i) =>
      `<rect x="${80+i*67%260}" y="${265+i*29%55}" width="9" height="3" rx="1.5"
      fill="${i%2?'#D4AF37':'#d94f7b'}"
      transform="rotate(${i*47} ${80+i*67%260} ${265+i*29%55})"/>`
    ).join('')}

    ${[85,130,290,335,135,285].map((x,i) =>
      `<g transform="translate(${x} ${i<4?222:140})">
        <path d="M0 20C-25 0-12-18 0-9C12-18 25 0 0 20Z" fill="#d7264c"/>
        <path d="M-10-10L0-6L10-10L0-16Z" fill="#2e8b5a"/>
        <path d="M-6 0h1M5 3h1M-1 8h1" stroke="#ffe08a" stroke-width="3"/>
      </g>`
    ).join('')}

    ${xs.map((x,i) =>
      `<rect x="${x-4}" y="100" width="8" height="46" rx="3" fill="${i%2?'#EACB79':'#fff'}"/>
      <path class="flame" d="M${x} 72Q${x+13} 92 ${x} 98Q${x-13} 92 ${x} 72" fill="#ffb629"/>
      <path class="smoke" d="M${x} 96q-12-14 0-27t0-30"/>`
    ).join('')}

    <text x="210" y="205" text-anchor="middle"
      font-family="Cormorant Garamond,serif" font-weight="700"
      font-size="30" fill="#8a6510">Happy Birthday</text>
    <text x="210" y="30" text-anchor="middle" font-size="26">✨👑✨</text>
  </svg>`;
}

/* =========================
   PARTICLE EFFECTS
========================= */
const cv = $('#fx');
let P = [];
let calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (cv) {
  const cx = cv.getContext('2d');

  const size = () => {
    cv.width = innerWidth;
    cv.height = innerHeight;
  };

  size();
  addEventListener('resize', size);

  function add(t,x,y,vx,vy,life) {
    P.push({
      t,x,y,vx,vy,life,
      c:['#D4AF37','#EACB79','#f5a9bc','#FFFDF5'][Math.random()*4|0]
    });
  }

  function burst(t,n) {
    if (calm) n = 8;
    for (let i=0;i<n;i++) {
      add(t,innerWidth/2,innerHeight*.55,
        (Math.random()-.5)*14,-Math.random()*13,150);
    }
  }

  if (!calm) {
    setInterval(() => {
      add('✦',Math.random()*innerWidth,innerHeight,
        0,-.6-Math.random(),500);
    },300);
  }

  (function draw() {
    cx.clearRect(0,0,cv.width,cv.height);
    P = P.filter(p => p.life-- > 0);

    for (const p of P) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.life < 200 && p.t !== '✦') {
        p.vy += .22;
        p.vx *= .98;
      }

      cx.fillStyle = p.c;
      cx.globalAlpha = Math.min(1,p.life/40);
      cx.font = '14px serif';

      if (p.t) cx.fillText(p.t,p.x,p.y);
      else cx.fillRect(p.x,p.y,8,5);
    }

    cx.globalAlpha = 1;
    requestAnimationFrame(draw);
  })();

  window.burst = burst;
}

/* =========================
   BACKGROUND MUSIC
========================= */
const song = $('#song');
const play = $('#play');
let fade;

if (song) {
  song.src = 'music.mp3';
  song.volume = .5;
}

if (song && play) {
  const events = ['click','pointerup','keydown'];

  function autoStart(e) {
    if (e?.target?.closest?.('#music')) return;

    song.play().then(() => {
      events.forEach(n => removeEventListener(n,autoStart,true));
      play.textContent = '🎵 Pause';
    }).catch(() => {});
  }

  events.forEach(n => addEventListener(n,autoStart,true));

  play.onclick = () => {
    events.forEach(n => removeEventListener(n,autoStart,true));
    clearInterval(fade);

    if (song.paused) {
      song.volume = 0;

      song.play().then(() => {
        play.textContent = '🎵 Pause';

        const target = Number($('#vol')?.value ?? .5);

        fade = setInterval(() => {
          song.volume = Math.min(target,song.volume+.05);
          if (song.volume >= target) clearInterval(fade);
        },80);

      }).catch(() => {
        play.textContent = '🎵 Play';
      });

    } else {
      song.pause();
      play.textContent = '🎵 Play';
    }
  };

  $('#vol')?.addEventListener('input',e => {
    clearInterval(fade);
    song.volume = Number(e.target.value);
  });
}

/* =========================
   NAVIGATION
========================= */
let ac;

function audio() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;

    ac = ac || new AudioContext();
    ac.resume();
    return ac;
  } catch {
    return null;
  }
}

const go = s => $(s)?.scrollIntoView({behavior:'smooth'});

$('#open')?.addEventListener('click',() => {
  audio();
  window.burst?.('✦',80);
  setTimeout(() => go('#party'),500);
});

$('#next')?.addEventListener('click',() => go('#gallery'));

$('#replay')?.addEventListener('click',() => {
  reset();
  go('#home');
});

const io = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('on');
  });
},{threshold:.15});

$$('.reveal').forEach(e => io.observe(e));

/* =========================
   WISH AND CANDLE BLOWING
========================= */
const wish = $('#wish');
const status = $('#status');

let timers = [];
let stream;
let raf;
let ready = false;
let session = 0;

const later = (f,ms) => timers.push(setTimeout(f,ms));

function stopMic() {
  cancelAnimationFrame(raf);
  stream?.getTracks().forEach(t => t.stop());
  stream = null;
}

function reset() {
  session++;
  timers.forEach(clearTimeout);
  timers = [];

  stopMic();
  ready = false;

  wish?.classList.remove('dim','out');

  if (status) {
    status.className = '';
    status.textContent = '';
  }

  if ($('#make')) $('#make').hidden = false;
  if ($('#blowbox')) $('#blowbox').hidden = true;
  if ($('#secret')) $('#secret').hidden = true;
  if ($('#mic')) $('#mic').disabled = false;
}

$('#reset')?.addEventListener('click',reset);

$('#make')?.addEventListener('click',() => {
  audio();

  $('#make').hidden = true;
  wish?.classList.add('dim');

  window.burst?.('✨',30);

  status.textContent = 'Think of something your heart truly wishes for...';

  [3,2,1].forEach((n,i) => {
    later(() => {
      status.className = 'count';
      status.textContent = n;
    },3000+i*1000);
  });

  later(() => {
    status.className = '';
    status.textContent = 'NOW BLOW YOUR CANDLES! 🎂';
    $('#blowbox').hidden = false;
    ready = true;
  },6000);
});

function chime() {
  const a = audio();
  if (!a) return;

  [523,659,784,1047].forEach((f,i) => {
    const o = a.createOscillator();
    const g = a.createGain();
    const t = a.currentTime+i*.16;

    o.frequency.value = f;
    g.gain.setValueAtTime(.12,t);
    g.gain.exponentialRampToValueAtTime(.001,t+1);

    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t+1);
  });
}

function blowOut() {
  if (!ready) return;

  ready = false;
  stopMic();

  wish?.classList.add('out');
  $('#blowbox').hidden = true;
  status.textContent = '';

  chime();

  window.burst?.('',180);
  window.burst?.('💗',25);
  window.burst?.('✦',50);

  later(() => {
    $('#secret').hidden = false;
  },1600);
}

$('#blow')?.addEventListener('click',blowOut);

$('#mic')?.addEventListener('click',async () => {
  const mine = session;
  $('#mic').disabled = true;

  try {
    const s = await navigator.mediaDevices.getUserMedia({
      audio:{
        noiseSuppression:false,
        echoCancellation:false
      }
    });

    if (mine !== session || !ready) {
      s.getTracks().forEach(t => t.stop());
      return;
    }

    stream = s;

    const a = audio();
    if (!a) throw new Error('Audio unavailable');

    const an = a.createAnalyser();
    an.fftSize = 1024;

    a.createMediaStreamSource(s).connect(an);

    const d = new Uint8Array(an.frequencyBinCount);
    let hits = 0;

    status.textContent = 'Listening... blow gently into the mic 🌬️';

    (function listen() {
      an.getByteFrequencyData(d);

      const low = d.slice(1,20).reduce((x,y) => x+y)/19;

      hits = low > 170 ? hits+1 : Math.max(0,hits-1);

      if (hits > 12) {
        blowOut();
      } else {
        raf = requestAnimationFrame(listen);
      }
    })();

  } catch {
    status.textContent = "The microphone isn't available. Tap “Blow out the candles” instead 💗";
    $('#mic').disabled = false;
  }
});

/* =========================
   PHOTO GALLERY
   Uses 1.jpg to 17.jpg
========================= */
const photos = $('#photos');
const box = $('#box');

let cur = 0;
const imgs = [];

if (photos) {
  for (let i=1;i<=17;i++) {
    const b = document.createElement('button');
    const img = new Image();

    img.alt = `Birthday memory ${i}`;
    img.src = `${i}.jpg`;
    img.loading = 'lazy';

    img.onerror = () => {
      b.remove();
    };

    b.appendChild(img);

    b.addEventListener('click',() => {
      if (!box) return;
      show(i-1);
      box.showModal();
    });

    photos.appendChild(b);
    imgs.push(img);
  }
}

function show(i) {
  if (!imgs.length || !box) return;

  cur = (i+imgs.length)%imgs.length;

  const viewer = box.querySelector('img');

  if (viewer) {
    viewer.src = imgs[cur].src;
    viewer.alt = imgs[cur].alt;
  }
}

$('#lp')?.addEventListener('click',() => show(cur-1));
$('#ln')?.addEventListener('click',() => show(cur+1));
$('#lx')?.addEventListener('click',() => box?.close());

box?.addEventListener('keydown',e => {
  if (e.key === 'ArrowLeft') show(cur-1);
  if (e.key === 'ArrowRight') show(cur+1);
});

/* =========================
   VIDEO GALLERY
   Uses 18.mp4 to 30.mp4
========================= */
const media = $('#media');
const empty = $('#empty');

if (media) {
  let loadedVideos = 0;

  for (let i=18;i<=30;i++) {
    const video = document.createElement('video');

    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.src = `${i}.mp4`;

    video.addEventListener('loadedmetadata',() => {
      loadedVideos++;
      if (empty) empty.hidden = true;
    });

    video.addEventListener('error',() => {
      video.remove();
      if (loadedVideos === 0 && media.children.length === 0 && empty) {
        empty.hidden = false;
      }
    });

    video.addEventListener('play',() => {
      if (song && !song.paused) {
        video.dataset.resumeMusic = 'true';
        song.pause();
      }
    });

    video.addEventListener('pause',() => {
      if (video.dataset.resumeMusic === 'true') {
        delete video.dataset.resumeMusic;
        song?.play().catch(() => {});
      }
    });

    video.addEventListener('ended',() => {
      if (video.dataset.resumeMusic === 'true') {
        delete video.dataset.resumeMusic;
        song?.play().catch(() => {});
      }
    });

    media.appendChild(video);
  }
}

/* =========================
   QUOTES
========================= */
const Q = [
  "Life is a journey. Make every step an adventure.",
  "The mountains are calling, and there's always another trail to explore.",
  "Collect moments, not just destinations.",
  "May your dreams be bigger than mountains and your adventures never-ending.",
  "Not all who wander are lost; some are simply finding their next adventure."
];

let q = 0;
let qt;

const quote = $('#quote');

if (quote) {
  quote.textContent = Q[0];

  function turn(n) {
    q = (q+n+Q.length)%Q.length;

    quote.style.opacity = 0;

    setTimeout(() => {
      quote.textContent = Q[q];
      quote.style.opacity = 1;
    },400);

    clearInterval(qt);
    qt = setInterval(() => turn(1),7000);
  }

  $('#nextq')?.addEventListener('click',() => turn(1));
  $('#prevq')?.addEventListener('click',() => turn(-1));

  qt = setInterval(() => turn(1),7000);
}

/* =========================
   LOADING SCREEN
========================= */
const done = () => $('#loader')?.classList.add('done');

if (document.readyState === 'complete') {
  done();
} else {
  addEventListener('load',() => setTimeout(done,600));
}

setTimeout(done,6000);

/* =========================
   BACK TO TOP
========================= */
addEventListener('scroll',() => {
  const top = $('#top');
  if (top) top.hidden = scrollY < 500;
},{passive:true});
