window.addEventListener("load", function () {
  new Swiper(".galleryswiper", {
    slidesPerView: 2.5,     // 한 화면에 2.5장
    spaceBetween: 20,       // 슬라이드 사이 여백(px)
    scrollbar: { el: ".swiper-scrollbar", hide: true },
  });
});