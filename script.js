
let current = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(n) {
  slides[current].classList.remove("active");
  current = (n + slides.length) % slides.length;
  slides[current].classList.add("active");
  window.scrollTo(0,0);
}

function nextSlide() {
  showSlide(current + 1);
}

function prevSlide() {
  showSlide(current - 1);
}

function goHome() {
  showSlide(0);
}

function uploadFoto(event,id) {
  const file = event.target.files[0];

  if(file) {
    document.getElementById(id).src =
      URL.createObjectURL(file);
  }
}

function playMusic(event) {
  const file = event.target.files[0];

  if(file) {
    const music = document.getElementById("music");
    music.src = URL.createObjectURL(file);
    music.play();
  }
}

// Animasi hati dan hiasan biru
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";

  const decorations = ["💙","💎","🦋","❄️","♡","✨"];

  heart.innerHTML =
    decorations[Math.floor(Math.random()*decorations.length)];

  heart.style.left = Math.random()*100 + "vw";
  heart.style.fontSize = (18+Math.random()*20) + "px";
  heart.style.animationDuration = (5+Math.random()*5) + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(),10000);
},600);
