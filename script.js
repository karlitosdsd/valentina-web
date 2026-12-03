const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const QUOTES = [
  "Hay canciones que suenan distinto cuando pienso en ti.",
  "Mi lugar favorito en el mundo es a tu lado.",
  "Si el amor tuviera voz, sonaría como tu risa.",
  "Contigo hasta el silencio se vuelve canción.",
  "No sé cuándo te volviste mi canción favorita.",
  "Cada nota de esta página lleva tu nombre.",
  "Y si es contigo, cualquier día es mi favorito."
];

const DEFAULT_SONGS = [
  {
    title: "Chinita Linda",
    artist: "Álvaro Díaz & Rawayana",
    album: "Felicilandia",
    note: "«Todos los días pido que te quedes en casa.»",
    cover: "assets/chinita-linda.jpg",
    audio: "songs/chinita-linda.mp3",
    start: 19,
    trimmed: true,
    hue: 342
  },
  {
    title: "La Mujer Que Bota Fuego",
    artist: "Manuel Medrano",
    album: "Manuel Medrano",
    note: "«Eres la mujer en la que se enloquece cuando el ombligo le beso.»",
    cover: "assets/la-mujer-que-bota-fuego.jpg",
    audio: "songs/la-mujer-que-bota-fuego.mp3",
    start: 69,
    trimmed: true,
    hue: 12
  },
  {
    title: "Te Quiero",
    artist: "Hombres G",
    album: "La Cagaste... Burt Lancaster",
    note: "«Necesito verte, ven corriendo a mí.»",
    cover: "assets/te-quiero.jpg",
    audio: "songs/te-quiero.mp3",
    start: 49,
    trimmed: true,
    hue: 328
  },
  {
    title: "Báilame",
    artist: "Danny Ocean",
    album: "54+1",
    note: "«Tú y yo, copa tras copa, bailando, tomando whisky en las rocas.»",
    cover: "assets/bailame.jpg",
    audio: "songs/bailame.mp3",
    start: 6,
    trimmed: true,
    hue: 300
  },
  {
    title: "Si Pudiera",
    artist: "Manuel Medrano",
    album: "Manuel Medrano",
    note: "«Si pudiera darle vueltas a la tierra una y otra vez, elegiría una con tu misma cara, con tu misma boca y tu misma piel.»",
    cover: "assets/la-mujer-que-bota-fuego.jpg",
    audio: "songs/si-pudiera.mp3",
    start: 73,
    trimmed: true,
    hue: 268
  },
  {
    title: "INAROW62.",
    artist: "Álvaro Díaz",
    album: "OMAKASE",
    note: "«Tú caíste del cielo; pa' mí sale el sol siempre que te veo.»",
    cover: "assets/inarow.jpg",
    audio: "songs/inarow62.mp3",
    start: 19,
    trimmed: true,
    hue: 350
  }
];

const REASONS = [
  "Por la forma en que tu risa me arregla el día entero.",
  "Porque contigo el silencio también es bonito.",
  "Por cómo dices mi nombre, como si fuera una canción.",
  "Porque haces que lo cotidiano se sienta mágico.",
  "Por tu forma de querer, sin miedo y sin prisa.",
  "Porque tus abrazos son mi lugar seguro.",
  "Por cómo se me olvida el mundo cuando estás cerca.",
  "Porque eres mi pensamiento favorito al despertar.",
  "Por lo mucho que te ríes de tus propios chistes.",
  "Porque me haces querer ser mejor persona.",
  "Por tus ojos, que tienen su propio clima.",
  "Porque hasta discutir contigo me sabe a nosotros.",
  "Por cómo cuidas los detalles pequeños.",
  "Porque contigo cualquier plan es el mejor plan.",
  "Por la paz que siento cuando duermes a mi lado.",
  "Porque eres mi canción favorita en repeat.",
  "Por cómo me miras cuando crees que no te veo.",
  "Porque tu voz es el sonido de mi hogar.",
  "Porque no necesito un motivo para elegirte.",
  "Porque, si volviera a empezar, te volvería a elegir."
];

const DEFAULT_COVER = "assets/cover-default.svg";
const HEART_PATH = "M16 29S1 19.5 1 9.5C1 4.8 4.8 1 9.5 1 12.2 1 14.6 2.4 16 4.6 17.4 2.4 19.8 1 22.5 1 27.2 1 31 4.8 31 9.5 31 19.5 16 29 16 29Z";
const BURST_COLORS = ["#d46a88", "#e39aae", "#c99a63", "#f2c6d3", "#a93f5f"];
const HUE_POOL = [342, 12, 300, 268, 350, 24, 320];
const FLOWER_COLORS = ["#e7a1b5", "#d46a88", "#f0c77a", "#c98f9f", "#e8c4a6", "#d8a0b2"];
const SVG_NS = "http://www.w3.org/2000/svg";

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([name, value]) => el.setAttribute(name, value));
  return el;
}

function flowerMarkup() {
  return `<svg viewBox="0 0 64 64" aria-hidden="true">
    <g fill="currentColor">
      <ellipse cx="32" cy="14" rx="7.4" ry="11.5" />
      <ellipse cx="32" cy="14" rx="7.4" ry="11.5" transform="rotate(72 32 32)" />
      <ellipse cx="32" cy="14" rx="7.4" ry="11.5" transform="rotate(144 32 32)" />
      <ellipse cx="32" cy="14" rx="7.4" ry="11.5" transform="rotate(216 32 32)" />
      <ellipse cx="32" cy="14" rx="7.4" ry="11.5" transform="rotate(288 32 32)" />
    </g>
    <circle cx="32" cy="32" r="6" fill="#f0c77a" />
    <circle cx="32" cy="32" r="2.6" fill="#a96b3f" />
  </svg>`;
}

function heartMarkup() {
  return `<svg viewBox="0 0 32 30" aria-hidden="true"><path d="${HEART_PATH}" /></svg>`;
}

function sprigMarkup() {
  return `<svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M8 56C20 44 26 28 40 8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
    <g fill="currentColor">
      <path d="M20 42C10 38 7 30 12 23C22 28 26 35 20 42Z" />
      <path d="M30 28C22 22 22 13 29 8C37 14 38 22 30 28Z" />
      <path d="M42 16C36 8 39 1 48 0C52 8 50 15 42 16Z" />
    </g>
    <circle cx="45" cy="8" r="3" fill="#e7a1b5" />
  </svg>`;
}

const synth = {
  ctx: null,
  master: null,
  timer: null,
  cfg: null,
  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    const delay = this.ctx.createDelay(1);
    delay.delayTime.value = 0.27;
    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.3;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2400;
    const wet = this.ctx.createGain();
    wet.gain.value = 0.45;
    this.master.connect(this.ctx.destination);
    this.master.connect(delay);
    delay.connect(filter);
    filter.connect(feedback);
    feedback.connect(delay);
    filter.connect(wet);
    wet.connect(this.ctx.destination);
  },
  play(index) {
    this.init();
    if (!this.ctx || !this.master) return;
    if (this.ctx.state === "suspended") this.ctx.resume();
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    const patterns = [
      [0, 2, 4, 7, 9, 12, 9, 7, 4, 2],
      [0, 3, 5, 7, 10, 12, 10, 7, 5, 3],
      [0, 4, 7, 12, 11, 7, 4, 0],
      [0, 2, 5, 7, 9, 12, 7, 5],
      [0, 5, 7, 12, 10, 7, 5, 2],
      [0, 2, 4, 9, 7, 4, 2, 0]
    ];
    const roots = [60, 57, 62, 55, 59, 64];
    const pattern = patterns[index % patterns.length];
    const root = roots[index % roots.length];
    const stepDur = 0.46 + (index % 3) * 0.06;
    this.cfg = { pattern, root, stepDur, step: 0 };
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
    this.master.gain.linearRampToValueAtTime(0.09, now + 0.5);
    const tick = () => {
      if (!this.cfg) return;
      const { pattern, root, stepDur } = this.cfg;
      const step = this.cfg.step;
      this.voice(root + pattern[step % pattern.length], stepDur * 1.5, 0.5);
      if (step % 4 === 0) this.voice(root - 12, stepDur * 2.4, 0.32);
      if (step % 8 === 5) this.voice(root + 7, stepDur * 1.2, 0.28);
      this.cfg.step++;
    };
    tick();
    this.timer = setInterval(tick, stepDur * 1000);
  },
  voice(midi, duration, gain) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = freq;
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gain, t + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(env);
    env.connect(this.master);
    osc.start(t);
    osc.stop(t + duration + 0.05);
  },
  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.cfg = null;
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
    this.master.gain.linearRampToValueAtTime(0.0001, now + 0.45);
  }
};

let songs = [...DEFAULT_SONGS];
let currentIndex = -1;
let displayStart = 0;

const songsWrap = $("#songs");
const nowPlaying = $("#nowPlaying");
const npTitle = $("#npTitle");
const npNote = $("#npNote");
const npCover = $("#npCover");
const npToggle = $("#npToggle");
const playerModal = $("#playerModal");
const playerClose = $("#playerClose");
const playerCover = $("#playerCover");
const playerTitleEl = $("#playerTitle");
const playerArtistEl = $("#playerArtist");
const playerNoteEl = $("#playerNote");
const playerPlay = $("#playerPlay");
const playerProgress = $("#playerProgress");
const playerCurrent = $("#playerCurrent");
const playerDuration = $("#playerDuration");
const audioPlayer = $("#audioPlayer");
let lastPlayerTrigger = null;
let seekToken = 0;

function formatStart(total) {
  const safe = Math.max(0, Math.floor(Number(total) || 0));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

function isAudioSong(song) {
  return Boolean(song && song.audio);
}

function isPlaying() {
  if (currentIndex < 0) return false;
  const song = songs[currentIndex];
  if (!song) return false;
  if (song.audio) return Boolean(audioPlayer && !audioPlayer.paused && !audioPlayer.ended);
  return Boolean(synth.cfg);
}

function syncPlayingCards() {
  $$(".song-card").forEach((card) => {
    const index = Number(card.dataset.index);
    const isOn = index === currentIndex;
    card.classList.toggle("is-playing", isOn);
    card.classList.toggle("is-paused", isOn && !isPlaying());
    card.setAttribute("aria-pressed", isOn ? "true" : "false");
  });
}

function syncPlayState() {
  const playing = isPlaying();
  const song = songs[currentIndex];
  if (playerModal) playerModal.classList.toggle("is-playing", playing);
  if (nowPlaying) {
    nowPlaying.classList.toggle("is-paused", !playing);
    nowPlaying.classList.toggle("no-audio", !isAudioSong(song));
  }
  if (playerPlay) playerPlay.setAttribute("aria-label", playing ? "Pausar" : "Reproducir");
  if (npToggle) npToggle.setAttribute("aria-label", playing ? "Pausar" : "Reproducir");
  syncPlayingCards();
}

function updateDuration() {
  if (!playerDuration || !audioPlayer) return;
  const duration = Number(audioPlayer.duration);
  const total = Number.isFinite(duration) && duration > 0 ? duration + displayStart : 0;
  playerDuration.textContent = total > 0 ? formatStart(total) : "0:00";
}

function updateProgress() {
  if (!audioPlayer) return;
  const duration = Number(audioPlayer.duration);
  const current = Number(audioPlayer.currentTime) || 0;
  const shown = displayStart + current;
  if (playerCurrent) playerCurrent.textContent = formatStart(shown);
  if (playerProgress && Number.isFinite(duration) && duration > 0) {
    const total = displayStart + duration;
    const percent = Math.min(100, Math.max(0, (shown / total) * 100));
    playerProgress.value = String(percent);
    playerProgress.style.setProperty("--progress", `${percent.toFixed(2)}%`);
  }
}

function startAudio(song) {
  if (!audioPlayer || !isAudioSong(song)) return;
  synth.stop();
  const start = Math.max(0, Math.floor(Number(song.start) || 0));
  const trimmed = Boolean(song.trimmed);
  const clipStart = trimmed ? 0 : start;
  displayStart = trimmed ? start : 0;
  const token = ++seekToken;
  const seekToStart = () => {
    if (token !== seekToken) return;
    try {
      audioPlayer.currentTime = clipStart;
    } catch (error) {
      return;
    }
    updateDuration();
    updateProgress();
  };
  audioPlayer.addEventListener("loadedmetadata", seekToStart, { once: true });
  audioPlayer.src = trimmed ? song.audio : `${song.audio}#t=${clipStart}`;
  try {
    audioPlayer.currentTime = clipStart;
  } catch (error) {
    // El navegador ajustará el segundo exacto cuando cargue los metadatos.
  }
  if (playerCurrent) playerCurrent.textContent = formatStart(start);
  if (playerProgress) {
    playerProgress.value = "0";
    playerProgress.style.setProperty("--progress", "0%");
  }
  const playPromise = audioPlayer.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch((error) => {
      if (error && error.name === "AbortError") return;
      syncPlayState();
    });
  }
  syncPlayState();
}

function pauseAudio() {
  if (!audioPlayer) return;
  audioPlayer.pause();
  syncPlayState();
}

function resumeAudio() {
  if (!audioPlayer || currentIndex < 0) return;
  const song = songs[currentIndex];
  if (!isAudioSong(song)) return;
  if (audioPlayer.ended) {
    audioPlayer.currentTime = song.trimmed ? 0 : Math.max(0, Math.floor(Number(song.start) || 0));
  }
  const playPromise = audioPlayer.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch((error) => {
      if (error && error.name === "AbortError") return;
      syncPlayState();
    });
  }
  syncPlayState();
}

function stopAudio() {
  if (!audioPlayer) return;
  seekToken++;
  displayStart = 0;
  try {
    audioPlayer.pause();
  } catch (error) {
    // Sin problema si el audio aún no estaba cargado.
  }
  audioPlayer.removeAttribute("src");
  audioPlayer.load();
  if (playerProgress) {
    playerProgress.value = "0";
    playerProgress.style.setProperty("--progress", "0%");
  }
  if (playerCurrent) playerCurrent.textContent = "0:00";
  if (playerDuration) playerDuration.textContent = "0:00";
}

function openPlayer(song, trigger, restart = false) {
  if (!playerModal || !song) return;
  const start = Math.max(0, Math.floor(Number(song.start) || 0));
  if (playerCover) {
    playerCover.src = song.cover || DEFAULT_COVER;
    playerCover.alt = song.album ? `Portada del álbum ${song.album}` : `Portada de ${song.title}`;
  }
  if (playerTitleEl) playerTitleEl.textContent = song.title;
  if (playerArtistEl) playerArtistEl.textContent = song.artist || "Para Valentina";
  if (playerNoteEl) playerNoteEl.textContent = song.note || "";
  lastPlayerTrigger = trigger || null;
  playerModal.classList.add("is-open");
  playerModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-player-open");
  if (restart) {
    startAudio(song);
  } else {
    updateDuration();
    updateProgress();
    syncPlayState();
  }
  setTimeout(() => {
    if (playerClose) playerClose.focus();
  }, 120);
}

function hidePlayer() {
  if (!playerModal) return;
  const wasOpen = playerModal.classList.contains("is-open");
  playerModal.classList.remove("is-open", "is-playing");
  playerModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-player-open");
  if (wasOpen && lastPlayerTrigger && lastPlayerTrigger.isConnected) lastPlayerTrigger.focus();
  lastPlayerTrigger = null;
}

function burst(x, y, count = 8) {
  if (reduceMotion) return;
  const total = count;
  for (let i = 0; i < total; i++) {
    const el = document.createElement("span");
    el.className = "burst-heart";
    el.textContent = "♥";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--fs", (10 + Math.random() * 12).toFixed(0) + "px");
    el.style.color = BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];
    document.body.appendChild(el);
    const angle = (Math.PI * 2 * i) / total + Math.random() * 0.5;
    const dist = 50 + Math.random() * 70;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 20;
    const rot = (Math.random() * 160 - 80).toFixed(0);
    const anim = el.animate(
      [
        { transform: "translate(-50%, -50%) scale(.4)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.1) rotate(${rot}deg)`,
          opacity: 0
        }
      ],
      { duration: 700 + Math.random() * 500, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
    anim.onfinish = () => el.remove();
  }
}

function seedPetals() {
  const wrap = $("#petals");
  if (!wrap) return;
  const total = 24;
  for (let i = 0; i < total; i++) {
    const isFlower = i % 3 === 0;
    const petal = document.createElement("span");
    petal.className = `petal${isFlower ? " is-flower" : " is-heart"}`;
    petal.style.setProperty("--size", ((isFlower ? 12 : 10) + Math.random() * (isFlower ? 18 : 16)).toFixed(1) + "px");
    petal.style.setProperty("--dur", (13 + Math.random() * 12).toFixed(1) + "s");
    petal.style.setProperty("--delay", (-Math.random() * 20).toFixed(1) + "s");
    petal.style.setProperty("--dx", (Math.random() * 160 - 80).toFixed(0) + "px");
    petal.style.setProperty("--op", (0.12 + Math.random() * 0.18).toFixed(2));
    petal.style.left = (Math.random() * 100).toFixed(1) + "%";
    petal.style.color = isFlower
      ? FLOWER_COLORS[i % FLOWER_COLORS.length]
      : (Math.random() > 0.5 ? "#d46a88" : "#c99a63");
    petal.innerHTML = isFlower ? flowerMarkup() : heartMarkup();
    wrap.appendChild(petal);
  }
}

function seedGarden() {
  const wrap = $("#garden");
  if (!wrap) return;
  const total = 20;
  for (let i = 0; i < total; i++) {
    const isFlower = i < 12;
    const el = document.createElement("span");
    el.className = `garden-bloom ${isFlower ? "is-flower" : "is-heart"}${i % 5 === 0 ? " is-soft" : ""}`;
    const col = i % 4;
    const row = Math.floor(i / 4);
    el.style.left = `${8 + col * 26 + (Math.random() * 12 - 6)}%`;
    el.style.top = `${6 + row * 22 + (Math.random() * 12 - 6)}%`;
    el.style.setProperty("--size", `${((isFlower ? 34 : 16) + Math.random() * (isFlower ? 44 : 22)).toFixed(0)}px`);
    el.style.setProperty("--op", (0.08 + Math.random() * 0.16).toFixed(2));
    el.style.setProperty("--dur", `${(9 + Math.random() * 8).toFixed(1)}s`);
    el.style.setProperty("--delay", `${(-Math.random() * 12).toFixed(1)}s`);
    el.style.setProperty("--rot", `${(Math.random() * 56 - 28).toFixed(1)}deg`);
    el.style.setProperty("--dx", `${(Math.random() * 32 - 16).toFixed(0)}px`);
    el.style.setProperty("--dy", `${(Math.random() * 32 - 16).toFixed(0)}px`);
    el.style.color = FLOWER_COLORS[i % FLOWER_COLORS.length];
    el.innerHTML = isFlower ? flowerMarkup() : heartMarkup();
    wrap.appendChild(el);
  }
}

function buildWreath() {
  const svg = svgEl("svg", { viewBox: "0 0 400 400", class: "hero-wreath", "aria-hidden": "true" });
  svg.appendChild(svgEl("circle", {
    cx: "200",
    cy: "200",
    r: "154",
    fill: "none",
    stroke: "rgba(236,208,168,.24)",
    "stroke-width": "1.2",
    "stroke-dasharray": "2 9"
  }));
  const leafPath = "M0 0C-9 -15 -8 -30 0 -42C8 -30 9 -15 0 0Z";
  const leafColors = ["#c98f9f", "#8ea27a", "#d8a0b2", "#b88293"];
  const count = 32;
  for (let i = 0; i < count; i++) {
    const angle = (360 / count) * i;
    const group = svgEl("g", { transform: `rotate(${angle} 200 200)`, opacity: i % 2 ? ".5" : ".72" });
    const leaf = svgEl("path", {
      d: leafPath,
      fill: leafColors[i % leafColors.length],
      transform: `translate(200 ${i % 2 ? 46 : 40}) scale(${i % 2 ? ".82" : "1"})`
    });
    group.appendChild(leaf);
    if (i % 8 === 0) {
      const flower = svgEl("g", { transform: "translate(200 32) scale(.9)" });
      for (let p = 0; p < 5; p++) {
        flower.appendChild(svgEl("ellipse", {
          cx: "0",
          cy: "-7",
          rx: "4.6",
          ry: "7.2",
          fill: i % 16 === 0 ? "#e7a1b5" : "#d8a0b2",
          transform: `rotate(${p * 72})`
        }));
      }
      flower.appendChild(svgEl("circle", { r: "2.6", fill: "#f0c77a" }));
      group.appendChild(flower);
    }
    svg.appendChild(group);
  }
  return svg;
}

function seedHeroGarden() {
  const wrap = $("#heroGarden");
  if (!wrap) return;
  wrap.appendChild(buildWreath());
  const spots = ["top-left", "top-right", "bottom-left", "bottom-right"];
  spots.forEach((spot, i) => {
    const el = document.createElement("span");
    el.className = `hero-bloom hero-bloom--${spot}`;
    el.style.setProperty("--size", `${i === 3 ? 66 : i === 2 ? 42 : 52}px`);
    el.style.setProperty("--dur", `${(7.5 + i * 1.4).toFixed(1)}s`);
    el.style.setProperty("--delay", `${(-i * 1.3).toFixed(1)}s`);
    el.style.color = FLOWER_COLORS[(i + 1) % FLOWER_COLORS.length];
    el.innerHTML = flowerMarkup();
    wrap.appendChild(el);
  });
}

function buildGarlandSvg() {
  const svg = svgEl("svg", { viewBox: "0 0 600 72", preserveAspectRatio: "none", "aria-hidden": "true" });
  const stem = svgEl("path", {
    class: "garland-stem",
    d: "M0 42 C60 14 120 64 190 38 S310 10 380 40 S510 64 600 28",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.4",
    "stroke-linecap": "round",
    opacity: ".55"
  });
  svg.appendChild(stem);
  return svg;
}

function decorateGarland(svg, stem) {
  const length = stem.getTotalLength();
  const leafPath = "M0 0C-8 -13 -7 -26 0 -36C7 -26 8 -13 0 0Z";
  const leafColors = ["#8ea27a", "#b88293", "#c98f9f", "#8ea27a"];
  const leafCount = 16;
  for (let i = 0; i < leafCount; i++) {
    const point = stem.getPointAtLength(((i + 0.5) / leafCount) * length);
    const group = svgEl("g", {
      transform: `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)}) rotate(${i % 2 ? 38 : -38})`,
      opacity: ".7"
    });
    group.appendChild(svgEl("path", { d: leafPath, fill: leafColors[i % leafColors.length] }));
    svg.appendChild(group);
  }
  [0.18, 0.4, 0.63, 0.85].forEach((progress, i) => {
    const point = stem.getPointAtLength(progress * length);
    const flower = svgEl("g", {
      transform: `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)}) scale(${i % 2 ? ".82" : "1"})`
    });
    for (let p = 0; p < 5; p++) {
      flower.appendChild(svgEl("ellipse", {
        cx: "0",
        cy: "-5.4",
        rx: "3.7",
        ry: "5.8",
        fill: i % 2 ? "#e7a1b5" : "#d8a0b2",
        transform: `rotate(${p * 72})`
      }));
    }
    flower.appendChild(svgEl("circle", { r: "2.2", fill: "#f0c77a" }));
    svg.appendChild(flower);
  });
}

function seedGarlands() {
  $$("[data-garland]").forEach((wrap, index) => {
    const svg = buildGarlandSvg();
    wrap.appendChild(svg);
    const stem = svg.querySelector(".garland-stem");
    if (stem) decorateGarland(svg, stem);
    wrap.classList.toggle("is-flipped", index % 2 === 1);
  });
}

let revealObserver = null;
if ("IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
  );
}

function observeReveals() {
  const items = $$(".reveal:not(.in)");
  if (!revealObserver) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  items.forEach((el) => revealObserver.observe(el));
}

let revealTicking = false;

function revealNearby() {
  const limit = window.innerHeight * 0.96;
  $$(".reveal:not(.in)").forEach((el) => {
    if (el.getBoundingClientRect().top < limit) {
      el.classList.add("in");
      if (revealObserver) revealObserver.unobserve(el);
    }
  });
}

function onRevealScroll() {
  if (revealTicking) return;
  revealTicking = true;
  requestAnimationFrame(() => {
    revealTicking = false;
    revealNearby();
  });
}

window.addEventListener("scroll", onRevealScroll, { passive: true });
window.addEventListener("resize", onRevealScroll);

function hueFor(song, index) {
  if (typeof song.hue === "number") return song.hue;
  return HUE_POOL[index % HUE_POOL.length];
}

function renderSongs() {
  if (!songsWrap) return;
  songsWrap.innerHTML = "";
  const frag = document.createDocumentFragment();
  songs.forEach((song, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "song-card reveal";
    card.style.setProperty("--hue", hueFor(song, index));
    card.dataset.index = String(index);
    card.setAttribute("aria-pressed", "false");
    card.setAttribute("aria-label", `Escuchar ${song.title} de ${song.artist}`);
    card.innerHTML = `
      <span class="song-art">
        <span class="song-disc" aria-hidden="true"></span>
        <span class="song-cover"></span>
      </span>
      <span class="song-meta">
        <span class="song-title"></span>
        <span class="song-artist"></span>
        <span class="song-note"></span>
      </span>
      <span class="song-play" aria-hidden="true"></span>
      <span class="card-sprig" aria-hidden="true">${sprigMarkup()}</span>`;
    const cover = card.querySelector(".song-cover");
    const coverImg = document.createElement("img");
    coverImg.src = song.cover || DEFAULT_COVER;
    coverImg.alt = song.album ? `Portada del álbum ${song.album}` : `Portada de ${song.title}`;
    coverImg.loading = "lazy";
    coverImg.decoding = "async";
    coverImg.addEventListener("error", () => {
      coverImg.src = DEFAULT_COVER;
    }, { once: true });
    cover.appendChild(coverImg);
    card.querySelector(".song-title").textContent = song.title;
    card.querySelector(".song-artist").textContent = song.artist || "Para Valentina";
    card.querySelector(".song-note").textContent = song.note || "";
    card.addEventListener("click", () => toggleSong(index, card));
    frag.appendChild(card);
  });
  songsWrap.appendChild(frag);
  observeReveals();
  revealNearby();
  syncPlayingCards();
}

function toggleSong(index, card) {
  const song = songs[index];
  if (!song) return;
  if (currentIndex === index) {
    if (isAudioSong(song)) {
      if (audioPlayer && audioPlayer.paused) {
        resumeAudio();
        openPlayer(song, card, false);
      } else {
        pauseAudio();
      }
    } else {
      stopSong();
    }
    return;
  }
  stopAudio();
  synth.stop();
  currentIndex = index;
  if (npTitle) npTitle.textContent = song.title;
  if (npNote) npNote.textContent = song.note || "";
  if (npCover) {
    npCover.src = song.cover || DEFAULT_COVER;
    npCover.alt = song.album ? `Portada del álbum ${song.album}` : `Portada de ${song.title}`;
  }
  if (nowPlaying) {
    nowPlaying.classList.add("is-visible");
    nowPlaying.setAttribute("aria-hidden", "false");
  }
  syncPlayingCards();
  if (isAudioSong(song)) {
    openPlayer(song, card, true);
  } else {
    hidePlayer();
    synth.play(index);
    syncPlayState();
  }
  if (card) {
    const rect = card.getBoundingClientRect();
    burst(rect.left + rect.width - 40, rect.top + rect.height / 2, 7);
  }
}

function stopSong() {
  currentIndex = -1;
  synth.stop();
  stopAudio();
  hidePlayer();
  if (nowPlaying) {
    nowPlaying.classList.remove("is-visible", "is-paused", "no-audio");
    nowPlaying.setAttribute("aria-hidden", "true");
  }
  syncPlayingCards();
}

const quoteEl = $("#quote");
let quoteIndex = 0;
if (quoteEl) {
  quoteEl.textContent = QUOTES[0];
  setInterval(() => {
    quoteIndex = (quoteIndex + 1) % QUOTES.length;
    quoteEl.classList.add("is-fading");
    setTimeout(() => {
      quoteEl.textContent = QUOTES[quoteIndex];
      quoteEl.classList.remove("is-fading");
    }, 430);
  }, 5200);
}

const reasonCard = $("#reasonCard");
const reasonText = $("#reasonText");
const reasonIndexEl = $("#reasonIndex");
const reasonSeenEl = $("#reasonSeen");
const reasonTotalEl = $("#reasonTotal");
let unseenReasons = [];
let seenReasons = new Set();
let currentReason = -1;

function resetReasons() {
  unseenReasons = REASONS.map((_, index) => index);
  for (let i = unseenReasons.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [unseenReasons[i], unseenReasons[j]] = [unseenReasons[j], unseenReasons[i]];
  }
  seenReasons = new Set();
  if (reasonSeenEl) reasonSeenEl.textContent = "0";
}

function updateReasonCount() {
  if (reasonSeenEl) reasonSeenEl.textContent = String(seenReasons.size);
}

function showReason(index) {
  currentReason = index;
  if (reasonText) reasonText.textContent = REASONS[index];
  if (reasonIndexEl) reasonIndexEl.textContent = String(index + 1).padStart(2, "0");
  if (reasonCard) {
    reasonCard.classList.remove("is-swapping");
    void reasonCard.offsetWidth;
    reasonCard.classList.add("is-swapping");
  }
  seenReasons.add(index);
  updateReasonCount();
}

function nextReason() {
  if (!unseenReasons.length) resetReasons();
  showReason(unseenReasons.pop());
}

if (reasonCard) {
  reasonCard.addEventListener("click", (event) => {
    nextReason();
    const rect = reasonCard.getBoundingClientRect();
    const x = event.clientX && event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
    const y = event.clientY && event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;
    burst(x, y, 6);
  });
}

if (reasonTotalEl) reasonTotalEl.textContent = String(REASONS.length).padStart(2, "0");
resetReasons();
showReason(unseenReasons.pop());

const closeBtn = $("#npClose");
if (closeBtn) closeBtn.addEventListener("click", stopSong);

if (playerClose) playerClose.addEventListener("click", stopSong);
$$("[data-player-close]").forEach((el) => el.addEventListener("click", stopSong));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && playerModal && playerModal.classList.contains("is-open")) {
    event.preventDefault();
    stopSong();
  }
});

if (playerPlay) {
  playerPlay.addEventListener("click", () => {
    if (!audioPlayer || currentIndex < 0) return;
    if (audioPlayer.paused) {
      resumeAudio();
    } else {
      pauseAudio();
    }
  });
}

if (npToggle) {
  npToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const song = songs[currentIndex];
    if (!song) return;
    if (isAudioSong(song)) {
      if (audioPlayer && audioPlayer.paused) {
        resumeAudio();
      } else {
        pauseAudio();
      }
    } else {
      stopSong();
    }
  });
}

if (playerProgress) {
  playerProgress.addEventListener("input", () => {
    if (!audioPlayer || currentIndex < 0) return;
    const duration = Number(audioPlayer.duration);
    if (!Number.isFinite(duration) || duration <= 0) return;
    const total = displayStart + duration;
    const shownTarget = (Number(playerProgress.value) / 100) * total;
    const target = Math.min(duration, Math.max(0, shownTarget - displayStart));
    try {
      audioPlayer.currentTime = target;
    } catch (error) {
      return;
    }
    updateProgress();
  });
}

if (audioPlayer) {
  audioPlayer.addEventListener("timeupdate", updateProgress);
  audioPlayer.addEventListener("loadedmetadata", updateDuration);
  audioPlayer.addEventListener("durationchange", updateDuration);
  audioPlayer.addEventListener("play", syncPlayState);
  audioPlayer.addEventListener("pause", syncPlayState);
  audioPlayer.addEventListener("ended", stopSong);
  audioPlayer.addEventListener("error", () => {
    if (currentIndex < 0 || !audioPlayer.getAttribute("src")) return;
    const song = songs[currentIndex];
    if (playerFallback && song && song.youtubeId) playerFallback.hidden = false;
    syncPlayState();
  });
}

if (nowPlaying) {
  nowPlaying.addEventListener("click", (event) => {
    if (event.target.closest("#npClose") || event.target.closest("#npToggle")) return;
    const song = songs[currentIndex];
    if (isAudioSong(song)) openPlayer(song, nowPlaying, false);
  });
}

const loveBtn = $("#loveBtn");
const footerText = $("#footerText");
const defaultFooter = footerText ? footerText.textContent : "";
const LOVE_LINES = [
  "Si volviera a empezar, te volvería a elegir. ♡",
  "Eres mi canción favorita, Valentina. ♡",
  "Gracias por existir, mi amor. ♡",
  "Te quiero más de lo que esta página puede decir. ♡"
];
let loveTimer = null;

if (loveBtn) {
  loveBtn.addEventListener("click", (event) => {
    const rect = loveBtn.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
    if (footerText) {
      footerText.textContent = LOVE_LINES[Math.floor(Math.random() * LOVE_LINES.length)];
      clearTimeout(loveTimer);
      loveTimer = setTimeout(() => {
        footerText.textContent = defaultFooter;
      }, 4200);
    }
  });
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopSong();
});

seedGarden();
seedHeroGarden();
seedPetals();
seedGarlands();
renderSongs();
observeReveals();
revealNearby();
