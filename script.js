/* --- 0. PRELOADER & CURSOR --- */
window.addEventListener("load", () => {
    const preloader = document.querySelector(".preloader");
    // Hilangkan loader setelah website selesai dimuat + sedikit delay
    setTimeout(() => {
        preloader.classList.add("fade-out");
    }, 1500);
});

// Logic Custom Cursor
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot mengikuti mouse langsung
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline mengikuti dengan sedikit delay (animasi halus)
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Efek Cursor Hover pada link/button
document.querySelectorAll('.hover-target').forEach(item => {
    item.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    item.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});


/* --- 1. HERO 3D TILT --- */
const card = document.getElementById('interactiveCard');
const container = document.querySelector('.hero');

container.addEventListener('mousemove', (e) => {
    let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});
container.addEventListener('mouseenter', () => card.style.transition = 'none');
container.addEventListener('mouseleave', () => {
    card.style.transition = 'all 0.5s ease';
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});

/* --- 2. SCROLL REVEAL --- */
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('show');
    });
});
document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));

/* --- 3. REVIEWS CAROUSEL --- */
const reviewTrack = document.querySelector('.review-track');
const slides = Array.from(reviewTrack.children);
const nextBtn = document.querySelector('.next-review');
const prevBtn = document.querySelector('.prev-review');

const slideWidth = slides[0].getBoundingClientRect().width;
slides.forEach((slide, index) => slide.style.left = slideWidth * index + 'px');

const moveToSlide = (track, currentSlide, targetSlide) => {
    track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
    currentSlide.classList.remove('current-review');
    targetSlide.classList.add('current-review');
}

nextBtn.addEventListener('click', () => {
    const currentSlide = reviewTrack.querySelector('.current-review');
    let nextSlide = currentSlide.nextElementSibling || slides[0];
    moveToSlide(reviewTrack, currentSlide, nextSlide);
});

prevBtn.addEventListener('click', () => {
    const currentSlide = reviewTrack.querySelector('.current-review');
    let prevSlide = currentSlide.previousElementSibling || slides[slides.length - 1];
    moveToSlide(reviewTrack, currentSlide, prevSlide);
});

window.addEventListener('resize', () => {
    const newWidth = slides[0].getBoundingClientRect().width;
    slides.forEach((slide, index) => slide.style.left = newWidth * index + 'px');
});

/* --- 4. MODAL POPUP --- */
const modal = document.getElementById('orderModal');
const triggers = document.querySelectorAll('.trigger-modal');
const closeBtn = document.querySelector('.close-modal');

triggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('active');
    });
});

closeBtn.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
