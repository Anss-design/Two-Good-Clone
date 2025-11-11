var swiper = new Swiper(".mySwiper", {
  spaceBetween: 100,
  centeredSlides: true,
  slidesPerView: "auto",
  initialSlide: 3,
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  clickable: true,
  breakpoints: {
    599: {
      spaceBetween: 0,
    },
  },
  on: {
    slideChange: function () {
      const activeSlide = this.slides[this.activeIndex];
      const h5Element = activeSlide.querySelector("h5");
      const currentSlideContent = document.getElementById("currentSlideContent");

      currentSlideContent.textContent = h5Element.textContent;

      gsap.fromTo(
        currentSlideContent,
        { opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.5, ease: "power2.out" }
      );
    },
    init: function () {
      const activeSlide = this.slides[this.activeIndex];
      const h5Element = activeSlide.querySelector("h5");
      const currentSlideContent = document.getElementById("currentSlideContent");

      currentSlideContent.textContent = h5Element.textContent;

      gsap.fromTo(
        currentSlideContent,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.5, ease: "power2.out" }
      );

      this.slides.forEach((slide, index) => {
        slide.addEventListener("click", () => {
          this.slideTo(index);
        });
      });
    },
  },
});
