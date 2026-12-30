
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);

  // ELEMENTS
  const loader = $("#loader");
  const song = $("#song");
  const cake = $("#cake");
  const status = $("#status");
  const blowbox = $("#blowbox");
  const secret = $("#secret");

  // HIDE LOADER
  window.addEventListener("load", () => {
    setTimeout(() => loader?.classList.add("done"), 700);
  });

  // GIF LOADER
  document.querySelectorAll("[data-gif]").forEach((element) => {
    const image = new Image();
    image.alt = "";
    image.onload = () => element.replaceChildren(image);
    image.onerror = () => {
      console.warn("GIF not found:", element.dataset.gif);
    };
    image.src = `images/gifs/${element.dataset.gif}.gif`;
  });

  // MUSIC CONTROLS
  const playButton = $("#play");
  const volume = $("#vol");

  if (song && volume) {
    song.volume = Number(volume.value);

    volume.addEventListener("input", () => {
      song.volume = Number(volume.value);
    });
  }

  async function toggleMusic() {
    if (!song || !playButton) return;

    if (song.paused) {
      try {
        await song.play();
        playButton.textContent = "⏸ Pause";
      } catch (error) {
        playButton.textContent = "🎵 Play";
        status.textContent = "Tap Play again to start the music.";
      }
    } else {
      song.pause();
      playButton.textContent = "🎵 Play";
    }
  }

  playButton?.addEventListener("click", toggleMusic);

  song?.addEventListener("play", () => {
    if (playButton) playButton.textContent = "⏸ Pause";
  });

  song?.addEventListener("pause", () => {
    if (playButton) playButton.textContent = "🎵 Play";
  });

  // NAVIGATION
  $("#open")?.addEventListener("click", () => {
    $("#party")?.scrollIntoView({ behavior: "smooth" });
    if (song?.paused) toggleMusic();
  });

  $("#next")?.addEventListener("click", () => {
    $("#gallery")?.scrollIntoView({ behavior: "smooth" });
  });

  $("#replay")?.addEventListener("click", () => {
    resetWish();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // BACK TO TOP BUTTON
  const topButton = $("#top");

  window.addEventListener("scroll", () => {
    if (topButton) {
      topButton.hidden = window.scrollY < 450;
    }
  });

  // REVEAL ELEMENTS WHEN SCROLLING
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }

  // PHOTO GALLERY: 1.jpg TO 17.jpg
  const photoContainer = $("#photos");
  const photoDialog = $("#box");
  const dialogImage = $("#box img");
  const dialogCaption = $("#box p");

  const photoFiles = Array.from(
    { length: 17 },
    (_, index) => `${index + 1}.jpg`
  );

  let currentPhoto = 0;

  photoFiles.forEach((file, index) => {
    const button = document.createElement("button");
    const image = document.createElement("img");

    image.src = file;
    image.alt = `Birthday memory ${index + 1}`;
    image.loading = "lazy";

    image.addEventListener("error", () => {
      button.remove();
      console.warn("Photo not found:", file);
    });

    button.appendChild(image);

    button.addEventListener("click", () => {
      currentPhoto = index;
      showPhoto(currentPhoto);

      if (typeof photoDialog.showModal === "function") {
        photoDialog.showModal();
      }
    });

    photoContainer?.appendChild(button);
  });

  function showPhoto(index) {
    if (!dialogImage || !dialogCaption) return;

    currentPhoto = (index + photoFiles.length) % photoFiles.length;
    dialogImage.src = photoFiles[currentPhoto];
    dialogCaption.textContent =
      `Birthday memory ${currentPhoto + 1} of ${photoFiles.length}`;
  }

  $("#prevq")?.addEventListener("click", () => {});
  $("#lp")?.addEventListener("click", () => {
    showPhoto(currentPhoto - 1);
  });

  $("#ln")?.addEventListener("click", () => {
    showPhoto(currentPhoto + 1);
  });

  $("#lx")?.addEventListener("click", () => {
    photoDialog?.close();
  });

  photoDialog?.addEventListener("click", (event) => {
    if (event.target === photoDialog) {
      photoDialog.close();
    }
  });

  // VIDEO GALLERY: 18.mp4 TO 30.mp4
  const mediaContainer = $("#media");
  const emptyMessage = $("#empty");
  let loadedVideos = 0;

  for (let number = 18; number <= 30; number++) {
    const video = document.createElement("video");

    video.src = `${number}.mp4`;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", `Birthday video ${number}`);

    video.addEventListener("loadedmetadata", () => {
      loadedVideos++;
      if (emptyMessage) emptyMessage.hidden = true;
    });

    video.addEventListener("error", () => {
      video.remove();
      console.warn("Video not found or cannot be loaded:", `${number}.mp4`);
    });

    // Pause background music while a video plays.
    let musicWasPlaying = false;

    video.addEventListener("play", () => {
      if (song && !song.paused) {
        musicWasPlaying = true;
        song.pause();
      }
    });

    video.addEventListener("pause", resumeMusic);
    video.addEventListener("ended", resumeMusic);

    function resumeMusic() {
      if (musicWasPlaying && song) {
        musicWasPlaying = false;
        song.play().catch(() => {});
      }
    }

    mediaContainer?.appendChild(video);
  }

  // WISH AND BIRTHDAY CAKE
  function buildCake() {
    if (!cake) return;

    cake.innerHTML = `
      <div class="cake-base"></div>
      <div class="candle"><span class="flame"></span></div>
      <div class="candle"><span class="flame"></span></div>
      <div class="candle"><span class="flame"></span></div>
    `;

    cake.classList.remove("blown");
  }

  buildCake();

  $("#make")?.addEventListener("click", () => {
    status.textContent = "Your wish is ready! Now blow out the candles. 💗";
    blowbox.hidden = false;
    $("#make").hidden = true;
  });

  function blowCandles() {
    if (!cake || cake.classList.contains("blown")) return;

    cake.classList.add("blown");
    status.textContent = "You did it! Your wish is on its way! ✨";

    blowbox.hidden = true;
    secret.hidden = false;

    celebrate();
  }

  $("#blow")?.addEventListener("click", blowCandles);

  // MICROPHONE BLOW DETECTION
  $("#mic")?.addEventListener("click", async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      status.textContent =
        "Microphone access is unavailable. Please use the Blow out the candles button.";
      return;
    }

    let stream;

    try {
      status.textContent = "Allow microphone access, then blow into your microphone. 🎤";

      stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) {
        throw new Error("Audio analysis is not supported.");
      }

      const audioContext = new AudioContextClass();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(stream);

      analyser.fftSize = 512;
      source.connect(analyser);

      const data = new Uint8Array(analyser.fftSize);
      let loudCount = 0;
      let finished = false;

      const startTime = Date.now();

      function listenForBlow() {
        if (finished) return;

        analyser.getByteTimeDomainData(data);

        let sum = 0;

        for (let i = 0; i < data.length; i++) {
          const value = (data[i] - 128) / 128;
          sum += value * value;
        }

        const volumeLevel = Math.sqrt(sum / data.length);

        if (volumeLevel > 0.12) {
          loudCount++;
        } else {
          loudCount = Math.max(0, loudCount - 1);
        }

        if (loudCount >= 5) {
          finished = true;
          stream.getTracks().forEach(track => track.stop());
          audioContext.close();
          blowCandles();
          return;
        }

        if (Date.now() - startTime > 12000) {
          finished = true;
          stream.getTracks().forEach(track => track.stop());
          audioContext.close();
          status.textContent =
            "Didn't detect a blow? You can press the candle button instead.";
          return;
        }

        requestAnimationFrame(listenForBlow);
      }

      listenForBlow();

    } catch (error) {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }

      console.error(error);
      status.textContent =
        "Microphone unavailable. Please use the Blow out the candles button.";
    }
  });

  function resetWish() {
    buildCake();

    if (status) status.textContent = "";
    if (blowbox) blowbox.hidden = true;
    if (secret) secret.hidden = true;

    const makeButton = $("#make");
    if (makeButton) makeButton.hidden = false;
  }

  $("#reset")?.addEventListener("click", resetWish);

  // QUOTES
  const quotes = [
    "The world is full of beautiful places waiting for you to explore.",
    "Never stop dreaming, discovering, and believing in yourself.",
    "Every new year is another chapter in your adventure.",
    "May your journey always be filled with happiness and wonderful memories.",
    "Keep exploring. Your best adventures are still ahead."
  ];

  let quoteIndex = 0;
  const quoteElement = $("#quote");

  function showQuote() {
    if (quoteElement) {
      quoteElement.textContent = `“${quotes[quoteIndex]}”`;
    }
  }

  $("#prevq")?.addEventListener("click", () => {
    quoteIndex = (quoteIndex - 1 + quotes.length) % quotes.length;
    showQuote();
  });

  $("#nextq")?.addEventListener("click", () => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    showQuote();
  });

  showQuote();

  // CONFETTI CELEBRATION
  const canvas = $("#fx");
  const context = canvas?.getContext("2d");
  let particles = [];
  let animationFrame = null;

  function resizeCanvas() {
    if (!canvas) return;

    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;

    context?.setTransform(
      devicePixelRatio, 0, 0,
      devicePixelRatio, 0, 0
    );
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function celebrate() {
    if (!canvas || !context) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    particles = Array.from({ length: 120 }, () => ({
      x: Math.random() * width,
      y: -20 - Math.random() * height * 0.4,
      size: 4 + Math.random() * 7,
      speed: 2 + Math.random() * 4,
      drift: (Math.random() - 0.5) * 3,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8,
      hue: Math.floor(Math.random() * 360)
    }));

    if (animationFrame) cancelAnimationFrame(animationFrame);

    function draw() {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.x += particle.drift;
        particle.y += particle.speed;
        particle.rotation += particle.rotationSpeed;

        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation * Math.PI / 180);
        context.fillStyle = `hsl(${particle.hue}, 75%, 65%)`;
        context.fillRect(
          -particle.size / 2,
          -particle.size / 2,
          particle.size,
          particle.size * 1.5
        );
        context.restore();
      });

      particles = particles.filter(particle => particle.y < height + 30);

      if (particles.length > 0) {
        animationFrame = requestAnimationFrame(draw);
      } else {
        context.clearRect(0, 0, width, height);
        animationFrame = null;
      }
    }

    draw();
  }
});
