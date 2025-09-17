var swiper = new Swiper(".mySwiper", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      loop: true,
      coverflowEffect: {
        rotate: 0, /* No rotation for a flatter stack */
        stretch: 80, /* Distance between slides */
        depth: 200, /* Perspective depth */
        modifier: 1, /* Reduce the "flying away" effect */
        slideShadows: false, /* Remove default shadows */
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          coverflowEffect: {
            stretch: 120,
            depth: 250,
          },
        },
        1024: {
          slidesPerView: "auto",
          coverflowEffect: {
            stretch: 80,
            depth: 200,
          },
        },
      }
    });