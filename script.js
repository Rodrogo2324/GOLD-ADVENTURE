const slides = Array.from(document.querySelectorAll(".carousel-slide"));
const previousButton = document.querySelector(".carousel-arrow-left");
const nextButton = document.querySelector(".carousel-arrow-right");
const dotsContainer = document.querySelector(".carousel-dots");

let currentSlide = 0;
let carouselTimer;

function renderDots() {
  slides.forEach((_, index) => {
    const button = document.createElement("button");
    button.className = "carousel-dot";
    button.type = "button";
    button.setAttribute("aria-label", `Ver fotografía ${index + 1}`);
    button.addEventListener("click", () => {
      showSlide(index);
      restartCarousel();
    });
    dotsContainer.appendChild(button);
  });
}

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });

  document.querySelectorAll(".carousel-dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === currentSlide);
    dot.setAttribute("aria-current", dotIndex === currentSlide ? "true" : "false");
  });
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function previousSlide() {
  showSlide(currentSlide - 1);
}

function startCarousel() {
  carouselTimer = window.setInterval(nextSlide, 5000);
}

function restartCarousel() {
  window.clearInterval(carouselTimer);
  startCarousel();
}

previousButton.addEventListener("click", () => {
  previousSlide();
  restartCarousel();
});

nextButton.addEventListener("click", () => {
  nextSlide();
  restartCarousel();
});

renderDots();
showSlide(0);
startCarousel();
