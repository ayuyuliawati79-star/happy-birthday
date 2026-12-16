
/* =======================================================
   UBAH BAGIAN INI SAJA
   ======================================================= */

const CONFIG = {
  nama: "Sayang",
  pengirim: "Aku",
  sandi: "2208",
  tanggalTeks: "💙 22 Agustus 💙",
  jadian: "2024-01-01T00:00:00",

  foto: [
    ["foto1.jpg", "Senyum Kita"],
    ["foto2.jpg", "Momen Favorit"],
    ["foto3.jpg", "Selalu Bersama"],
    ["foto4.jpg", "Tempat Bahagiaku"]
  ],

  surat: `Untuk orang paling istimewa di hidupku,

Kamu membuat setiap hari terasa lebih cerah hanya dengan menjadi dirimu sendiri. Terima kasih untuk cinta, kebaikan, dan kesabaranmu.

Aku beruntung sekali punya kamu. Semoga ulang tahun ini membawa bahagia sebanyak yang sudah kamu beri untukku.

Selamat ulang tahun, cintaku! 💙`,

  pesanIkon: [
    ["📖", "Cerita Kita", "Dari dua orang asing, jadi rumah satu sama lain."],
    ["🌹", "Cinta Kita", "Tumbuh pelan-pelan, tapi akarnya kuat."],
    ["♾️", "Selamanya", "Aku mau merayakan ulang tahunmu yang berikutnya juga."],
    ["💙", "Selalu", "Apa pun yang terjadi, aku di pihakmu."]
  ]
};

/* ======================================================= */

const $ = s => document.querySelector(s);

const audio = $('#audio');
const video = $('#video');
const music = $('#music');

document.querySelectorAll('[data-c]').forEach(el => {
  el.textContent = CONFIG[el.dataset.c];
});

// MUSIK
function mainkan() {
  audio.play()
    .then(() => music.classList.add('on'))
    .catch(() => {});
}

function jeda() {
  audio.pause();
  music.classList.remove('on');
}

music.onclick = () => {
  audio.paused ? mainkan() : jeda();
};

let lanjutMusik = false;

video.onplay = () => {
  lanjutMusik = !audio.paused;
  jeda();
};

video.onpause = video.onended = () => {
  if (lanjutMusik) mainkan();
  lanjutMusik = false;
};

// PINDAH HALAMAN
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

// LOGIN
$('#loginForm').onsubmit = e => {
  e.preventDefault();

  const ok =
    $('#user').value.trim().toLowerCase() === CONFIG.nama.toLowerCase() &&
    $('#pass').value === CONFIG.sandi;

  if (ok) {
    music.style.display = 'block';
    mainkan();
    buka('p2');
    return;
  }

  $('#err').textContent = 'Hmm, belum tepat. Coba ingat-ingat lagi 🥺';

  const f = e.target;
  f.classList.remove('goyang');
  void f.offsetWidth;
  f.classList.add('goyang');
};

// PENGHITUNG HARI
function hitung() {
  let t = Math.max(
    0,
    Math.floor((Date.now() - new Date(CONFIG.jadian)) / 1000)
  );

  $('#d').textContent = Math.floor(t / 86400);
  $('#h').textContent = Math.floor(t / 3600) % 24;
  $('#m').textContent = Math.floor(t / 60) % 60;
  $('#s').textContent = t % 60;
}

hitung();
setInterval(hitung, 1000);

// GALERI FOTO
CONFIG.foto.forEach(([file, judul], i) => {
  const el = document.createElement('div');

  el.className = 'polaroid';
  el.style.setProperty('--r', (i % 2 ? 3 : -3) + 'deg');

  el.innerHTML = '<div class="foto">📷</div><p></p>';
  el.querySelector('p').textContent = judul;

  const img = new Image();

  img.onload = () => {
    const f = el.querySelector('.foto');
    f.style.backgroundImage = `url("${file}")`;
    f.textContent = '';

    el.onclick = () => {
      $('#lightbox img').src = file;
      $('#lightbox').style.display = 'flex';
    };
  };

  img.src = file;
  $('#gallery').appendChild(el);
});

$('#lightbox').onclick = e => {
  e.currentTarget.style.display = 'none';
};

// SURAT MENGETIK
$('#envelope').onclick = e => {
  e.currentTarget.style.display = 'none';
  $('#letter').style.display = 'block';

  const huruf = Array.from(CONFIG.surat);
  let i = 0;

  const t = setInterval(() => {
    $('#typed').textContent += huruf[i++];

    if (i >= huruf.length) {
      clearInterval(t);
      $('#sign').textContent = 'Selamanya milikmu, ' + CONFIG.pengirim;
    }
  }, 35);
};

// KUE ULANG TAHUN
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

// PESAN IKON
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

// ANIMASI LATAR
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

const hati = Array.from({length:34}, () => ({
  x: Math.random(),
  y: Math.random(),
  s: acak(8,30),
  v: acak(.0004,.0015),
  a: acak(.12,.55),
  f: acak(0,6)
}));

const bintang = Array.from({length:90}, () => ({
  x: Math.random(),
  y: Math.random(),
  r: acak(.4,1.6),
  f: acak(0,6)
}));

let partikel = [];

function gambarHati(x, y, s, a) {
  bx.save();
  bx.translate(x, y);
  bx.scale(s/20, s/20);
  bx.globalAlpha = a;

  bx.fillStyle = '#2f8cff';
  bx.shadowColor = '#62e0ff';
  bx.shadowBlur = 18;

  bx.beginPath();
  bx.moveTo(0,6);
  bx.bezierCurveTo(-14,-4,-7,-15,0,-7);
  bx.bezierCurveTo(7,-15,14,-4,0,6);
  bx.fill();

  bx.restore();
}

// CONFETTI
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
      x: acak(0,fx.width),
      y: acak(-fx.height,0),
      vx: acak(-1,1),
      vy: acak(2,5),
      g: .01,
      s: acak(3,8),
      w: warna[i % 5],
      umur: 260
    });
  }
}

// KEMBANG API
function kembangApi() {
  const x = acak(.1,.9) * fx.width;
  const y = acak(.08,.45) * fx.height;

  const w = Math.random() < .5
    ? '#62e0ff'
    : '#a9c4ff';

  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2;
    const v = acak(1,4.5);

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

// EFEK SAAT LAYAR DISENTUH
document.addEventListener('pointerdown', e => {
  for (let i = 0; i < 10; i++) {
    partikel.push({
      x: e.clientX,
      y: e.clientY,
      vx: acak(-2.5,2.5),
      vy: acak(-3,1),
      g: .08,
      s: acak(2,5),
      w: '#8fe6ff',
      umur: 40
    });
  }
});

// ANIMASI BERJALAN
function loop(t) {
  bx.clearRect(0,0,bg.width,bg.height);
  c.clearRect(0,0,fx.width,fx.height);

  bintang.forEach(b => {
    bx.globalAlpha = .35 + .35 * Math.sin(t/600+b.f);
    bx.fillStyle = '#cfe8ff';

    bx.beginPath();
    bx.arc(b.x*bg.width,b.y*bg.height,b.r,0,7);
    bx.fill();
  });

  hati.forEach(h => {
    h.y -= h.v;

    if (h.y < -.05) {
      h.y = 1.05;
      h.x = Math.random();
    }

    gambarHati(
      h.x*bg.width + Math.sin(t/900+h.f)*14,
      h.y*bg.height,
      h.s,
      h.a
    );
  });

  partikel = partikel.filter(p =>
    p.umur > 0 && p.y < fx.height + 20
  );

  partikel.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.g;
    p.umur--;

    c.globalAlpha = Math.min(1,p.umur/40);
    c.fillStyle = p.w;
    c.fillRect(p.x,p.y,p.s,p.s*.7);
  });

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
