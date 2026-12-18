
/* =======================================================
   UBAH BAGIAN INI SAJA
   ======================================================= */
const CONFIG = {
  nama: "Sayang",
  pengirim: "your favorite girl",
  sandi: "0519",
  tanggalTeks: "💙 19 Desember 💙",

  foto: [
    ["foto1.jpg", ""],
    ["foto2.jpg", ""],
    ["foto3.jpg", ""],
    ["foto4.jpg", ""],
    ["foto5.jpg", ""],
    ["foto6.jpg", ""],
    ["foto7.jpg", ""],
    ["foto8.jpg", ""],
    ["foto9.jpg", ""],
    ["foto10.jpg", ""],
    ["foto11.jpg", ""],
    ["foto12.jpg", ""],
    ["foto13.jpg", ""],
    ["foto14.jpg", ""],
    ["foto15.jpg", ""],
    ["foto16.jpg", ""],
    ["foto17.jpg", ""],
    ["foto18.jpg", ""],
    ["foto19.jpg", ""],
    ["foto20.jpg", ""],
    ["foto21.jpg", ""],
    ["foto22.jpg", ""],
    ["foto23.jpg", ""],
    ["foto24.jpg", ""],
    ["foto25.jpg", ""],
    ["foto26.jpg", ""],
    ["foto27.jpg", ""],
    ["foto28.jpg", ""]
  ],

  surat: `HAPPY BIRTHDAY TO MY FAVORITE BOYYYY!! 🎂💗

Selamat ulang tahun, sayangkuuu

Kalau boleh berharap, aku ingin di umurmu yang sekarang, kamu lebih banyak menemukan alasan untuk tersenyum daripada alasan untuk bersedih.

Aku tahu hidup nggak selalu mudah. Ada hari-hari yang melelahkan dan hal-hal yang mungkin nggak mudah buat kamu ceritakan. Tapi aku harap kamu nggak pernah kehilangan semangat untuk terus melangkah. Semoga semua impian yang selama ini kamu perjuangkan bisa satu per satu terwujud.

Thank you for being you. Thank you for every little moment, every laugh, every story, and every memory we've made together.

I hope this new chapter brings you closer to everything you've been dreaming of. And if life allows, I hope I can still be part of many more birthdays with you.

You deserve to be loved, appreciated, and celebrated, not just today but every single day.

Happy birthday, my love. I love you, always.`,

  pesanIkon: [
    ["📖", "Cerita Kita", "Dari dua orang asing, jadi rumah satu sama lain."],
    ["🌹", "Cinta Kita", "Tumbuh pelan-pelan, tapi akarnya kuat."],
    ["♾️", "Selamanya", "Aku mau merayakan ulang tahunmu yang berikutnya juga."],
    ["💙", "Selalu", "Apa pun yang terjadi, aku di pihakmu."]
  ]
};

/* =======================================================
   JANGAN UBAH BAGIAN DI BAWAH INI
   ======================================================= */

const $ = s => document.querySelector(s);
const video = $('#video');

document.querySelectorAll('[data-c]').forEach(el => {
  el.textContent = CONFIG[el.dataset.c];
});

/* MUSIK YOUTUBE */
let player;
let youtubeReady = false;
let musikDimulai = false;
let lanjutMusik = false;

const youtubeScript = document.createElement('script');
youtubeScript.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(youtubeScript);

window.onYouTubeIframeAPIReady = function() {
  player = new YT.Player('youtubePlayer', {
    height: '1',
    width: '1',
    videoId: 'nNJkh92SwUk',
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: 'nNJkh92SwUk',
      playsinline: 1,
      rel: 0
    },
    events: {
      onReady: function() {
        youtubeReady = true;
      }
    }
  });
};

function mainkanMusik() {
  if (!youtubeReady || !player) return;

  player.unMute();
  player.setVolume(70);
  player.playVideo();
  musikDimulai = true;
}

function jedaMusik() {
  if (youtubeReady && player) {
    player.pauseVideo();
  }
}

function lanjutkanMusik() {
  if (youtubeReady && player && musikDimulai) {
    player.playVideo();
  }
}

/* NAVIGASI HALAMAN */
function buka(id) {
  video.pause();

  document.querySelectorAll('.page').forEach(p => {
    p.classList.toggle('active', p.id === id);
  });

  scrollTo(0, 0);

  if (id === 'p2') {
    resetKue();
    confetti(160);
  }
}

document.querySelectorAll('[data-go]').forEach(b => {
  b.onclick = () => buka(b.dataset.go);
});

/* LOGIN */
$('#loginForm').onsubmit = e => {
  e.preventDefault();

  const ok =
    $('#user').value.trim().toLowerCase() === CONFIG.nama.toLowerCase() &&
    $('#pass').value === CONFIG.sandi;

  if (ok) {
    mainkanMusik();
    buka('p2');
    return;
  }

  $('#err').textContent =
    'Hmm, belum tepat. Coba ingat-ingat lagi 🥺';

  const f = e.target;
  f.classList.remove('goyang');
  void f.offsetWidth;
  f.classList.add('goyang');
};

/* VIDEO KENANGAN */
video.onplay = () => {
  lanjutMusik = musikDimulai;
  jedaMusik();
};

video.onpause = () => {
  if (lanjutMusik) {
    lanjutkanMusik();
    lanjutMusik = false;
  }
};

video.onended = () => {
  if (lanjutMusik) {
    lanjutkanMusik();
    lanjutMusik = false;
  }
};

/* =======================================================
   GALERI FOTO + LIGHTBOX GESER KANAN KIRI
   ======================================================= */

let fotoAktif = 0;
const lightbox = $('#lightbox');
const gambarBesar = $('#lightbox img');

gambarBesar.draggable = false;

function tampilkanFoto() {
  gambarBesar.src = CONFIG.foto[fotoAktif][0];
}

function fotoSelanjutnya() {
  fotoAktif = (fotoAktif + 1) % CONFIG.foto.length;
  tampilkanFoto();
}

function fotoSebelumnya() {
  fotoAktif =
    (fotoAktif - 1 + CONFIG.foto.length) % CONFIG.foto.length;

  tampilkanFoto();
}

CONFIG.foto.forEach(([file, judul], i) => {
  const el = document.createElement('div');

  el.className = 'polaroid';
  el.style.setProperty('--r', (i % 2 ? 3 : -3) + 'deg');

  el.innerHTML = '<div class="foto">📷</div><p></p>';
  el.querySelector('p').textContent = judul;

  const img = new Image();

  img.onload = () => {
    const f = el.querySelector('.foto');

    f.innerHTML = '';
    f.style.background = 'none';

    img.style.width = '100%';
    img.style.height = 'auto';
    img.style.display = 'block';
    img.style.objectFit = 'contain';

    f.appendChild(img);

    el.onclick = () => {
      fotoAktif = i;
      tampilkanFoto();
      lightbox.style.display = 'flex';
    };
  };

  img.onerror = () => {
    el.querySelector('.foto').textContent =
      'Foto tidak ditemukan';
  };

  img.src = file;

  $('#gallery').appendChild(el);
});

/* TUTUP FOTO */
lightbox.onclick = e => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
};

/* GESER FOTO DI HP */
let posisiAwal = 0;
let posisiAkhir = 0;

lightbox.addEventListener('touchstart', e => {
  posisiAwal = e.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener('touchend', e => {
  posisiAkhir = e.changedTouches[0].screenX;

  const jarak = posisiAwal - posisiAkhir;

  if (Math.abs(jarak) < 50) return;

  if (jarak > 0) {
    fotoSelanjutnya();
  } else {
    fotoSebelumnya();
  }
}, { passive: true });

/* GESER FOTO DENGAN MOUSE */
let mouseAwal = 0;
let sedangGeser = false;

lightbox.addEventListener('mousedown', e => {
  if (e.target === gambarBesar) {
    mouseAwal = e.clientX;
    sedangGeser = true;
  }
});

lightbox.addEventListener('mouseup', e => {
  if (!sedangGeser) return;

  const jarak = mouseAwal - e.clientX;

  if (Math.abs(jarak) > 50) {
    if (jarak > 0) {
      fotoSelanjutnya();
    } else {
      fotoSebelumnya();
    }
  }

  sedangGeser = false;
});

lightbox.addEventListener('mouseleave', () => {
  sedangGeser = false;
});

/* TOMBOL KEYBOARD */
document.addEventListener('keydown', e => {
  if (lightbox.style.display !== 'flex') return;

  if (e.key === 'ArrowRight') {
    fotoSelanjutnya();
  }

  if (e.key === 'ArrowLeft') {
    fotoSebelumnya();
  }

  if (e.key === 'Escape') {
    lightbox.style.display = 'none';
  }
});

/* SURAT MENGETIK */
$('#envelope').onclick = e => {
  e.currentTarget.style.display = 'none';
  $('#letter').style.display = 'block';

  const huruf = Array.from(CONFIG.surat);
  let i = 0;

  const t = setInterval(() => {
    $('#typed').textContent += huruf[i++];

    if (i >= huruf.length) {
      clearInterval(t);
      $('#sign').textContent =
        'With love, ' + CONFIG.pengirim;
    }
  }, 35);
};

/* KUE */
let pesta;

$('#blow').onclick = () => {
  $('#cake').classList.add('off');
  $('#blow').style.display = 'none';
  $('#wish').style.display = 'block';

  confetti(220);
  kembangApi();

  clearInterval(pesta);
  pesta = setInterval(kembangApi, 900);
};

function resetKue() {
  clearInterval(pesta);

  $('#cake').classList.remove('off');
  $('#blow').style.display = '';
  $('#wish').style.display = 'none';
  $('#toast').textContent = '';
}

/* PESAN IKON */
CONFIG.pesanIkon.forEach(([ikon, judul, pesan]) => {
  const b = document.createElement('button');

  b.innerHTML = '<i></i><span></span>';

  b.querySelector('i').textContent = ikon;
  b.querySelector('span').textContent = judul;

  b.onclick = () => {
    $('#toast').textContent = pesan;
  };

  $('#icons').appendChild(b);
});

/* ANIMASI LATAR, CONFETTI, KEMBANG API */
const bg = $('#bgCanvas');
const fx = $('#fxCanvas');

const bx = bg.getContext('2d');
const c = fx.getContext('2d');

function ukuran() {
  [bg, fx].forEach(k => {
    k.width = innerWidth;
    k.height = innerHeight;
  });
}

ukuran();
addEventListener('resize', ukuran);

const acak = (a, b) => a + Math.random() * (b - a);

const hati = Array.from({length: 34}, () => ({
  x: Math.random(),
  y: Math.random(),
  s: acak(8, 30),
  v: acak(.0004, .0015),
  a: acak(.12, .55),
  f: acak(0, 6)
}));

const bintang = Array.from({length: 90}, () => ({
  x: Math.random(),
  y: Math.random(),
  r: acak(.4, 1.6),
  f: acak(0, 6)
}));

let partikel = [];

function gambarHati(x, y, s, a) {
  bx.save();
  bx.translate(x, y);
  bx.scale(s / 20, s / 20);
  bx.globalAlpha = a;

  bx.fillStyle = '#2f8cff';
  bx.shadowColor = '#62e0ff';
  bx.shadowBlur = 18;

  bx.beginPath();
  bx.moveTo(0, 6);
  bx.bezierCurveTo(-14, -4, -7, -15, 0, -7);
  bx.bezierCurveTo(7, -15, 14, -4, 0, 6);
  bx.fill();

  bx.restore();
}

function confetti(n) {
  const warna = [
    '#62e0ff',
    '#2f8cff',
    '#ffffff',
    '#9bb8ff',
    '#ffd978'
  ];

  for (let i = 0; i < n; i++) {
    partikel.push({
      x: acak(0, fx.width),
      y: acak(-fx.height, 0),
      vx: acak(-1, 1),
      vy: acak(2, 5),
      g: .01,
      s: acak(3, 8),
      w: warna[i % 5],
      umur: 260
    });
  }
}

function kembangApi() {
  const x = acak(.1, .9) * fx.width;
  const y = acak(.08, .45) * fx.height;

  const w = Math.random() < .5
    ? '#62e0ff'
    : '#a9c4ff';

  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2;
    const v = acak(1, 4.5);

    partikel.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      g: .04,
      s: 3,
      w,
      umur: 70
    });
  }
}

document.addEventListener('pointerdown', e => {
  for (let i = 0; i < 10; i++) {
    partikel.push({
      x: e.clientX,
      y: e.clientY,
      vx: acak(-2.5, 2.5),
      vy: acak(-3, 1),
      g: .08,
      s: acak(2, 5),
      w: '#8fe6ff',
      umur: 40
    });
  }
});

function loop(t) {
  bx.clearRect(0, 0, bg.width, bg.height);
  c.clearRect(0, 0, fx.width, fx.height);

  bintang.forEach(b => {
    bx.globalAlpha = .35 + .35 * Math.sin(t / 600 + b.f);
    bx.fillStyle = '#cfe8ff';

    bx.beginPath();
    bx.arc(
      b.x * bg.width,
      b.y * bg.height,
      b.r,
      0,
      7
    );

    bx.fill();
  });

  hati.forEach(h => {
    h.y -= h.v;

    if (h.y < -.05) {
      h.y = 1.05;
      h.x = Math.random();
    }

    gambarHati(
      h.x * bg.width + Math.sin(t / 900 + h.f) * 14,
      h.y * bg.height,
      h.s,
      h.a
    );
  });

  partikel = partikel.filter(
    p => p.umur > 0 && p.y < fx.height + 20
  );

  partikel.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.g;
    p.umur--;

    c.globalAlpha = Math.min(1, p.umur / 40);
    c.fillStyle = p.w;
    c.fillRect(p.x, p.y, p.s, p.s * .7);
  });

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
