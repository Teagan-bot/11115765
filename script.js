
:root {
  --green: #315c45;
  --green-dark: #203e30;
  --cream: #fffaf0;
  --pink: #f5dce1;
  --gold: #d8b56d;
  --text: #34483a;
  --white: #ffffff;
  --shadow: 0 12px 35px rgba(42, 58, 43, .12);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  color: var(--text);
  background: var(--cream);
  font-family: "Nunito", sans-serif;
  line-height: 1.7;
  overflow-x: hidden;
}

button,
input {
  font: inherit;
}

button {
  cursor: pointer;
}

h1,
h2,
h3 {
  font-family: "Cormorant Garamond", serif;
  line-height: 1.15;
}

h1 {
  font-size: clamp(3rem, 7vw, 5.8rem);
  margin: 12px 0;
}

h2 {
  font-size: clamp(2.3rem, 5vw, 3.5rem);
}

h3 {
  font-size: clamp(1.8rem, 4vw, 2.5rem);
}

p {
  max-width: 720px;
  margin: 12px auto;
}

[hidden] {
  display: none !important;
}

/* LOADER */
#loader {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: var(--cream);
  text-align: center;
  transition: opacity .5s ease, visibility .5s ease;
}

#loader img {
  width: 130px;
  height: 130px;
  object-fit: contain;
}

#loader i {
  width: 150px;
  height: 5px;
  overflow: hidden;
  border-radius: 20px;
  background: #eadfd0;
}

#loader i::after {
  content: "";
  display: block;
  width: 45%;
  height: 100%;
  background: var(--green);
  animation: loading 1s infinite ease-in-out;
}

#loader.done {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

@keyframes loading {
  from { transform: translateX(-110%); }
  to { transform: translateX(340%); }
}

/* CANVAS EFFECT */
#fx {
  position: fixed;
  inset: 0;
  z-index: 20;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* MUSIC CONTROL */
#music {
  position: fixed;
  z-index: 50;
  top: 15px;
  right: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 13px;
  border: 1px solid rgba(49, 92, 69, .12);
  border-radius: 30px;
  background: rgba(255, 250, 240, .92);
  box-shadow: var(--shadow);
  backdrop-filter: blur(10px);
}

#music button {
  border: 0;
  color: var(--green);
  background: transparent;
  font-weight: 700;
}

#vol {
  width: 85px;
  accent-color: var(--green);
}

/* BUTTONS */
.btn {
  display: inline-block;
  padding: 13px 23px;
  margin: 8px 4px;
  border: 0;
  border-radius: 30px;
  color: white;
  background: var(--green);
  box-shadow: 0 5px 15px rgba(49, 92, 69, .18);
  font-weight: 700;
  text-decoration: none;
  transition: transform .2s ease, background .2s ease;
}

.btn:hover {
  transform: translateY(-3px);
  background: var(--green-dark);
}

.btn.alt {
  color: var(--green);
  background: #e8eee6;
}

.btn.small {
  padding: 9px 17px;
  font-size: .9rem;
}

/* HERO */
.full {
  min-height: 100vh;
}

.scene {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 22px 65px;
  text-align: center;
  overflow: hidden;
}

#home {
  background:
    linear-gradient(rgba(255, 250, 240, .68), rgba(255, 250, 240, .83)),
    url("images/hero.svg") center / cover no-repeat;
}

.hero-content,
.finale-content {
  position: relative;
  z-index: 2;
  width: min(900px, 100%);
}

.eyebrow {
  color: #9a7950;
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: .2em;
  text-transform: uppercase;
}

#home h1 {
  color: var(--green-dark);
}

#home p {
  font-size: 1.15rem;
}

.hint {
  display: block;
  margin-top: 22px;
  color: var(--green);
  text-decoration: none;
}

.Explorer {
  min-height: 100px;
}

/* FLOATING DECORATIONS */
.fly {
  position: absolute;
  top: 18%;
  left: 8%;
  font-size: 2.5rem;
  animation: float 4s ease-in-out infinite;
}

.fly.two {
  top: auto;
  right: 9%;
  bottom: 17%;
  left: auto;
  animation-delay: 1.5s;
}

.gif img {
  display: inline-block;
  max-width: 100%;
  height: auto;
  object-fit: contain;
}

.float {
  display: inline-block;
  animation: float 3.5s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-13px); }
}

/* GENERAL SECTIONS */
main > section {
  padding: 85px 22px;
  text-align: center;
}

#party,
#gallery,
#video-gallery {
  background: var(--cream);
}

#wish {
  background: #f7e9e6;
}

.big {
  color: var(--green);
}

.sub {
  color: #788477;
}

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 22px;
  margin: 25px auto;
}

.row .gif {
  min-width: 65px;
  min-height: 65px;
}

.letter {
  width: min(750px, 100%);
  margin: 35px auto 0;
  padding: 30px;
  border: 1px solid rgba(49, 92, 69, .12);
  border-radius: 20px;
  background: rgba(255, 255, 255, .75);
  box-shadow: var(--shadow);
}

.letter p {
  margin: 13px auto;
}

/* CAKE AND CANDLES */
.stage {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 190px;
  margin: 25px auto;
}

.side {
  width: 85px;
}

#cake {
  position: relative;
  width: 190px;
  height: 145px;
}

.cake-base {
  position: absolute;
  bottom: 0;
  left: 10px;
  width: 170px;
  height: 85px;
  border: 3px solid #d99d83;
  border-radius: 14px 14px 22px 22px;
  background: linear-gradient(#f7c8b7 0 18%, #fff0df 18% 100%);
  box-shadow: 0 8px 0 #d99d83;
}

.cake-base::before {
  content: "";
  position: absolute;
  top: 18px;
  left: 0;
  width: 100%;
  height: 8px;
  background: #fff8ec;
}

.candle {
  position: absolute;
  z-index: 2;
  bottom: 84px;
  width: 9px;
  height: 39px;
  border-radius: 4px;
  background: repeating-linear-gradient(
    135deg,
    #fff 0 5px,
    #d7a95f 5px 9px
  );
}

.candle:nth-child(1) { left: 48px; }
.candle:nth-child(2) { left: 90px; }
.candle:nth-child(3) { left: 132px; }

.flame {
  position: absolute;
  top: -14px;
  left: -2px;
  width: 13px;
  height: 17px;
  border-radius: 50% 50% 50% 0;
  background: #ffb52e;
  box-shadow: 0 0 15px #ffb52e;
  transform: rotate(-45deg);
  animation: flicker .5s infinite alternate;
}

@keyframes flicker {
  to { transform: rotate(-40deg) scale(.85); }
}

#cake.blown .flame {
  display: none;
}

#status {
  min-height: 28px;
  color: var(--green);
  font-weight: 700;
}

/* GALLERIES */
.photo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  width: min(1100px, 100%);
  margin: 30px auto 0;
}

.photo-grid button {
  padding: 0;
  overflow: hidden;
  border: 5px solid white;
  border-radius: 15px;
  background: white;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: transform .25s ease;
}

.photo-grid button:hover {
  transform: translateY(-5px) rotate(-1deg);
}

.photo-grid img {
  display: block;
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.media-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 18px;
  width: min(1100px, 100%);
  margin: 30px auto 0;
}

.media-grid video {
  display: block;
  width: 100%;
  border: 5px solid white;
  border-radius: 15px;
  background: #222;
  box-shadow: var(--shadow);
}

/* QUOTES */
#quotes {
  min-height: 420px;
  background:
    linear-gradient(rgba(255, 250, 240, .78), rgba(255, 250, 240, .88)),
    url("images/sunset.svg") center / cover no-repeat;
}

.quote-card {
  width: min(750px, 100%);
  padding: 35px;
  border: 1px solid rgba(49, 92, 69, .12);
  border-radius: 22px;
  background: rgba(255, 255, 255, .8);
  box-shadow: var(--shadow);
}

#quote {
  min-height: 100px;
  margin: 20px auto;
  color: var(--green-dark);
  font-family: "Cormorant Garamond", serif;
  font-size: clamp(1.8rem, 4vw, 2.7rem);
}

.quote-buttons {
  margin-top: 20px;
}

/* FINALE */
#finale {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px 22px;
  color: var(--green-dark);
  text-align: center;
  background:
    linear-gradient(rgba(255, 250, 240, .55), rgba(255, 250, 240, .78)),
    url("images/sunset.svg") center / cover no-repeat;
}

#finale h2,
#finale h3 {
  color: var(--green-dark);
}

/* REVEAL */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity .8s ease, transform .8s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* DIALOG */
dialog {
  width: min(650px, calc(100% - 30px));
  max-height: 90vh;
  padding: 25px;
  border: 0;
  border-radius: 18px;
  color: var(--text);
  background: var(--cream);
  box-shadow: 0 20px 70px rgba(0, 0, 0, .3);
}

dialog::backdrop {
  background: rgba(20, 30, 22, .7);
  backdrop-filter: blur(4px);
}

#box > img {
  display: block;
  max-width: 100%;
  max-height: 65vh;
  margin: 0 auto;
  border-radius: 10px;
  object-fit: contain;
}

.dialog-close {
  position: absolute;
  top: 8px;
  right: 12px;
  border: 0;
  color: var(--green);
  background: transparent;
  font-size: 2rem;
}

.dialog-buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
}

/* BACK TO TOP */
#top {
  position: fixed;
  z-index: 40;
  right: 18px;
  bottom: 18px;
  display: grid;
  width: 45px;
  height: 45px;
  place-items: center;
  border-radius: 50%;
  color: white;
  background: var(--green);
  box-shadow: var(--shadow);
  font-size: 1.4rem;
  text-decoration: none;
}

@media (max-width: 600px) {
  main > section {
    padding: 65px 16px;
  }

  #music {
    top: 10px;
    right: 10px;
    padding: 7px 10px;
  }

  #vol {
    width: 60px;
  }

  .letter,
  .quote-card {
    padding: 22px 17px;
  }

  .photo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .photo-grid img {
    height: 150px;
  }

  .media-grid {
    grid-template-columns: 1fr;
  }

  .stage {
    gap: 8px;
  }

  .side {
    width: 55px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
