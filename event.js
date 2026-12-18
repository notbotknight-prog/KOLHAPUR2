
let currentIndex = 0;
const images = document.querySelectorAll('.carousel-image');

function showSlide(index) {
    images.forEach((img, i) => {
        img.classList.remove('active');
        if (i === index) {
            img.classList.add('active');
        }
    });
}

function nextSlide() {
    if (images.length === 0) return;

    currentIndex = (currentIndex + 1) % images.length;
    showSlide(currentIndex);
}

function prevSlide() {
    if (images.length === 0) return;

    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showSlide(currentIndex);
}

const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');

if (nextButton) nextButton.addEventListener('click', nextSlide);
if (prevButton) prevButton.addEventListener('click', prevSlide);

showSlide(currentIndex);