const track = document.querySelector(".carousel-track");
let slides = Array.from(track.children);
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const dotsNav = document.querySelector(".dots");
const carousel = document.querySelector(".carousel");

let index = 1;
let interval;
let isDragging = false;
let startX = 0;
let currentTranslate = 0;
let prevTranslate = 0;

/* 🔁 CLONE FOR INFINITE LOOP */
const firstClone = slides[0].cloneNode(true);
const lastClone = slides[slides.length - 1].cloneNode(true);

track.appendChild(firstClone);
track.insertBefore(lastClone, slides[0]);

slides = Array.from(track.children);

track.style.transform = `translateX(-100%)`;

/* DOTS */
slides.slice(1, -1).forEach((_, i) => {
  const dot = document.createElement("button");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(i + 1));
  dotsNav.appendChild(dot);
});

const dots = Array.from(dotsNav.children);

/* UPDATE */
function updateSlide() {
  track.style.transition = "transform 0.6s cubic-bezier(.22,.61,.36,1)";
  track.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(d => d.classList.remove("active"));
  if (dots[index - 1]) dots[index - 1].classList.add("active");
}

/* NEXT / PREV */
function nextSlide() {
  if (index >= slides.length - 1) return;
  index++;
  updateSlide();
}

function prevSlide() {
  if (index <= 0) return;
  index--;
  updateSlide();
}

nextBtn.onclick = nextSlide;
prevBtn.onclick = prevSlide;

/* INFINITE FIX */
track.addEventListener("transitionend", () => {
  if (slides[index].isSameNode(firstClone)) {
    track.style.transition = "none";
    index = 1;
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  if (slides[index].isSameNode(lastClone)) {
    track.style.transition = "none";
    index = slides.length - 2;
    track.style.transform = `translateX(-${index * 100}%)`;
  }
});

/* AUTOPLAY */
function startAuto() {
  interval = setInterval(nextSlide, 3000);
}

function stopAuto() {
  clearInterval(interval);
}

carousel.addEventListener("mouseenter", stopAuto);
carousel.addEventListener("mouseleave", startAuto);

/* KEYBOARD */
carousel.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
});

/* DRAG / SWIPE */
carousel.addEventListener("mousedown", startDrag);
carousel.addEventListener("touchstart", startDrag);

carousel.addEventListener("mouseup", endDrag);
carousel.addEventListener("touchend", endDrag);

carousel.addEventListener("mousemove", drag);
carousel.addEventListener("touchmove", drag);

function startDrag(e) {
  isDragging = true;
  startX = getPositionX(e);
  stopAuto();
}

function drag(e) {
  if (!isDragging) return;
  const currentX = getPositionX(e);
  const diff = currentX - startX;

  track.style.transition = "none";
  track.style.transform = `translateX(calc(-${index * 100}% + ${diff}px))`;
}

function endDrag(e) {
  if (!isDragging) return;
  isDragging = false;

  const endX = getPositionX(e);
  const diff = endX - startX;

  if (diff < -50) nextSlide();
  else if (diff > 50) prevSlide();
  else updateSlide();

  startAuto();
}

function getPositionX(e) {
  return e.type.includes("mouse") ? e.pageX : e.touches[0].clientX;
}

/* INIT */
startAuto();