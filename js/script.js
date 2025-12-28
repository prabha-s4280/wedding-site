AOS.init({
  duration: 1200,
  once: true
});

/* Floating Hearts */
const heartsContainer = document.querySelector('.hearts-container');

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 4 + Math.random() * 4 + 's';
  heart.style.opacity = Math.random();

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(createHeart, 300);

const slides = document.querySelectorAll('.hero-slider .slide');
let currentSlide = 0;

setInterval(() => {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}, 4000);

const state = { groom: 0, bride: 0 };

function rotateCircle(type) {
  const circle = document.querySelector(`.circle[data-circle="${type}"]`);
  const faces = circle.querySelectorAll('.face');

  faces[state[type]].classList.remove('active');
  state[type] = (state[type] + 1) % faces.length;
  faces[state[type]].classList.add('active');

  const angle = state[type] * 120;
  circle.style.transform = `rotate(${angle}deg)`;
  faces.forEach(face => face.style.transform = `rotate(-${angle}deg)`);
}
window.addEventListener("load", () => {
  const loader = document.querySelector(".video-loader");
  setTimeout(() => loader.classList.add("hidden"), 1800);
});
