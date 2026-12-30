document.getElementById('year').textContent = new Date().getFullYear();
if (typeof Swiper !== 'undefined') {
    new Swiper('.portfolio-swiper', {
        loop: true, spaceBetween: 22, grabCursor: true,
        autoplay: { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        breakpoints: { 0: { slidesPerView: 1 }, 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
    });
}