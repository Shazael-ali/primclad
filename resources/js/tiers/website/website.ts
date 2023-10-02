/**
 * website.ts Common Script File
 *
 * @project yii2
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, July 10, 2023 at 11:49 AM GMT+3
 *
 */

import "@scss/tiers/website/website.scss";
import AOS from "aos";
import "aos/dist/aos.css";
// import Swiper JS
// core version + navigation, pagination modules:
import Swiper from "swiper";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
// import Swiper and modules styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/bundle";

// import 'owl.carousel/dist/assets/owl.carousel.css';
// import 'owl.carousel';
// import carousel from 'vue-owl-carousel';

(() => {
  function main() {
    showClosePopup();
    subMenuActions();
    swiper();
    menu_colors(".menu a");
    menu_colors(".sub-cat a");
    swiper2();
    // scrollTo();
    closePopup();
    swiper3();
    factoryCarousel();
    AOS.init();

    //
  }

  document.addEventListener("readystatechange", async (event: any) => {
    if (event.target.readyState === "complete") {
      // (await import("@/modules/theme"))?.initTheme?.()
      main();
    }
  });
})();

function subMenuActions() {
  let elements: any = [];

  let zIndex = 1;
  document.querySelectorAll(".menu a.has-sub").forEach((a) => {
    const id = a.id;
    const sub = document.querySelector(`[data-target=${id}]`);
    if (sub) {
      elements.push([a, sub]);
      a.addEventListener("mouseover", () => {
        sub.classList.add("active");
        sub.style.zIndex = ++zIndex;

        // document.querySelectorAll(".category_names").forEach((a) => {
        //   a.addEventListener("mouseover", (event) => {
        //     if (
        //       !(
        //         a === event.target ||
        //         a.contains(event.target)
        //       )
        //     ) {
        //       a.classList.remove("sub-active");

        //     } else {
        //       a.classList.remove("sub-active");

        //     }
        //   })
        // })
      });
    }
  });
  document.addEventListener("mouseover", (event) => {
    elements.forEach(([a, sub]) => {
      if (
        !(
          a === event.target ||
          a.contains(event.target) ||
          sub === event.target ||
          sub.contains(event.target)
        )
      ) {
        sub.classList.remove("active");
      } else {
      }
    });
  });
}
function menu_colors(link) {
  document.addEventListener("mouseout", (event) => {
    // If the link is not the active link, apply inactive link style
    document.querySelectorAll(link).forEach((a) => {
      if (a !== activeLink) {
        a.style.color = activeLinkStyle.color;
      }
    });
  });

  let activeLink: HTMLAnchorElement | null = null; // Track the active link

  // Define CSS styles for active and inactive links
  const activeLinkStyle = {
    color: "#1077ac", // Change this to your desired active link color
  };

  const inactiveLinkStyle = {
    color: "gray", // Change this to your desired inactive link color
  };

  // Loop through each link with a submenu
  document.querySelectorAll(link).forEach((a) => {
    // Add event listener for mouseover
    a.addEventListener("mouseout", () => {
      // Apply active link style when hovering

      if (activeLink && activeLink !== a) {
        document.querySelectorAll(link).forEach((a) => {
          a.style.color = inactiveLinkStyle.color;
        });
      } // Update the active link
    });
    a.addEventListener("mouseover", () => {
      document.querySelectorAll(link).forEach((a) => {
        a.style.color = inactiveLinkStyle.color;
      });
      // Apply active link style when hovering
      a.style.color = activeLinkStyle.color;
      activeLink = a; // Update the active link
    });
  });

  // Add a global event listener to handle mouseover outside of the links
}
function swiper() {
  const swiper = new Swiper(".swiper", {
    // Optional parameters
    direction: "horizontal",

    // If we need pagination
    pagination: {
      el: ".swiper-pagination",
    },

    // Navigation arrows
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    // And if we need scrollbar
    scrollbar: {
      el: ".swiper-scrollbar",
    },

    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 40,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 50,
      },
    },
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    speed: 1000,
    loop: true,
    modules: [Autoplay, Navigation, Pagination],
  });
}
function swiper3() {
  const swiper = new Swiper(".swiper3", {
    // Optional parameters
    direction: "horizontal",

    // If we need pagination
    pagination: {
      el: ".swiper-pagination",
    },

    // Navigation arrows
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    // And if we need scrollbar
    scrollbar: {
      el: ".swiper-scrollbar",
    },

    breakpoints: {
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 1,
        spaceBetween: 40,
      },
      1024: {
        slidesPerView: 1,
        spaceBetween: 50,
      },
    },
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    speed: 1000,
    loop: true,
    modules: [Autoplay, Navigation, Pagination],
  });
}
function swiper2() {
  const swiper2 = new Swiper(".swiper2", {
    // Optional parameters
    direction: "horizontal",

    // If we need pagination
    pagination: {
      el: ".swiper-pagination",
    },

    // Navigation arrows
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    // And if we need scrollbar
    scrollbar: {
      el: ".swiper-scrollbar",
    },

    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 40,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 50,
      },
    },
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    speed: 2000,
    loop: true,
    modules: [Autoplay, Navigation, Pagination],
  });
}
function showClosePopup() {
  var images = document.querySelectorAll(".image");

  for (var i = 0; i < images.length; i++) {
    images[i].addEventListener("click", (event) => {
      var popup = document.getElementById("popup") as HTMLElement;
      var popupImage = document.getElementById(
        "popup-image"
      ) as HTMLImageElement;
      var srcValue = event.currentTarget.getAttribute("src"); // Use event.currentTarget
      popupImage.src = srcValue;
      popup.style.display = "flex";
    });
  }
}
function closePopup() {
  var popup = document.getElementById("popup") as HTMLElement;
  document.addEventListener("click", (event) => {
    if (event.target == popup) {
      popup.style.display = "none";
    }
  });
}

// function scrollTo() {
//   document.querySelectorAll(".scroll-to").forEach((a) => {
//     a.addEventListener("click", (e) => {
//       const elementId = a.getAttribute("href").split("#")[1];
//       const element = document.getElementById(elementId);
//       if (element) {
//         e.preventDefault();
//         element.scrollIntoView({ behavior: "smooth" });
//       }
//     });
//   });
// }
function factoryCarousel() {
  const carousel = document.querySelector(".carousel");
  const carouselInner = document.querySelector(".carousel-inner");
  const images = carouselInner?.querySelectorAll(".carou-img");
  const prevButton = document.querySelector(".carousel-prev");
  const nextButton = document.querySelector(".carousel-next");
  const numImages = images?.length; // Divide by 2 to account for the duplicated images
  let currentIndex = 0;

  function nextImage() {
    currentIndex++;
    if (currentIndex >= numImages) {
      currentIndex = 0;
    }
    updateCarousel();
  }

  function prevImage() {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = numImages - 1;
    }
    updateCarousel();
  }

  function updateCarousel() {
    if (window.innerWidth <= 600) {
      // For small screens when showing just one image
      var translateXValue = `-${currentIndex * 100}%`;
    } else {
      var translateXValue = `-${currentIndex * 50}%`;
    }
    carouselInner.style.transform = `translateX(${translateXValue})`;
    carouselInner.style.transform = `translateX(${translateXValue})`;
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
      nextImage();
    } else if (event.key === "ArrowLeft") {
      prevImage();
    }
  });
  let startX;
  carouselInner?.addEventListener("touchstart", function (event) {
    startX = event.touches[0].clientX;
  });

  carouselInner?.addEventListener("touchend", function (event) {
    const endX = event.changedTouches[0].clientX;
    const deltaX = endX - startX;

    if (deltaX > 50) {
      prevImage();
    } else if (deltaX < -50) {
      nextImage();
    }
  });

  // Start the carousel by updating the initial state
  prevButton?.addEventListener("click", prevImage);
  nextButton?.addEventListener("click", nextImage);
}
// function scrollTo() {
//   var headerWrapper = document.querySelector(".header-wrapper");
//   document.querySelectorAll(".scroll-to").forEach((a) => {
//     a.addEventListener("click", (e) => {
//       const elementId = a.getAttribute("href").split("#")[1];
//       const element = document.getElementById(elementId);
//       if (element) {
//         // e.preventDefault();
//         const elementRect = element.getBoundingClientRect();
//         const headerHeight = headerWrapper.offsetHeight;
//         console.log(headerHeight);
//         if (Math.abs(elementRect.top - headerHeight) < 1) {
//           // If already at the section
//           // window.scrollBy(0, -120);
//           setTimeout(() => {
//             console.log("up");
//             element.scrollBy(0, -120);
//           }, 200);
//         } else {
//           setTimeout(() => {
//             window.scrollBy(0, -120);
//             console.log("scrolling");
//           }, 2000);
//           element.scrollIntoView({ behavior: "smooth" });
//         }
//       }
//     });
//   });
// }
