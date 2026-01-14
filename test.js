/* ============ Hero Slider ============ */
(function () {
  "use strict";

  /* ============ Load Swiper Library ============ */
  function loadSwiper(callback) {
    if (typeof Swiper !== "undefined") {
      callback();
      return;
    }

    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdn.jsdelivr.net/npm/swiper@8/swiper-bundle.min.css";
    document.head.appendChild(css);

    var script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/swiper@8/swiper-bundle.min.js";
    script.onload = function () {
      callback();
    };
    script.onerror = function () {
      console.error("❌ Failed to load Swiper");
    };
    document.head.appendChild(script);
  }

  /* ============ Initialize App ============ */
  function init() {
    loadSwiper(function () {
      setTimeout(function () {
        rebuildHeroSlider();
      }, 0);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* ============ Rebuild HTML Structure ============ */
  function rebuildHeroSlider() {
    const oldSliderSection = document.querySelector(".s-block--hero-slider");

    if (!oldSliderSection) return;

    const oldSlides = oldSliderSection.querySelectorAll(".swiper-slide");
    const slidesData = [];

    oldSlides.forEach((slide, index) => {
      const overlayBg = slide.querySelector(".overlay-bg");
      const title = slide.querySelector("h2");
      const description = slide.querySelector("p");

      const bgImage = overlayBg
        ? overlayBg.style.backgroundImage.replace(
            /url\(['"]?(.+?)['"]?\)/i,
            "$1"
          )
        : "";

      slidesData.push({
        image: bgImage,
        title: title ? title.textContent.trim() : `عنوان السلايد ${index + 1}`,
        description: description
          ? description.textContent.trim()
          : `وصف السلايد ${index + 1}`,
      });
    });

    if (slidesData.length === 0) {
      slidesData.push(
        {
          image:
            "https://cdn.salla.sa/form-builder/lXtUWE2FRmCXN14IHMmWMvWfC2YwmDy9bStNcXWb.png",
          title: "عنوان السلايد الأول",
          description: "وصف قصير للسلايد الأول",
        },
        {
          image:
            "https://cdn.salla.sa/form-builder/uAQLwWnvXsmOKMBotqIj9KOKOAc2sXcdwupLlSvY.png",
          title: "عنوان السلايد الثاني",
          description: "وصف قصير للسلايد الثاني",
        },
        {
          image:
            "https://cdn.files.salla.network/homepage/1103914182/ca333a22-ecbe-40eb-abf1-05f138dbd709.webp",
          title: "عنوان السلايد الثالث",
          description: "وصف قصير للسلايد الثالث",
        }
      );
    }

    let newSliderHTML = `
      <div class="bk-slider">
        <div class="swiper hero-swiper">
          <div class="swiper-wrapper">
    `;

    slidesData.forEach((slide) => {
      newSliderHTML += `
        <div class="swiper-slide" style="background-image: url('${slide.image}');">
          <div class="slide-content">
            <h2>${slide.title}</h2>
            <p>${slide.description}</p>
          </div>
        </div>
      `;
    });

    newSliderHTML += `
          </div>
        </div>
        <div class="navigations-actions">
          <div class="swiper-button-prev">
            <i class="sicon-arrow-left"></i>
          </div>
          <div class="swiper-pagination"></div>
          <div class="swiper-button-next">
            <i class="sicon-arrow-right"></i>
          </div>
        </div>
      </div>
    `;

    oldSliderSection.innerHTML = newSliderHTML;

    setTimeout(function () {
      initNewSwiper();
    }, 200);
  }

  /* ============ Configure Swiper Instance ============ */
  function initNewSwiper() {
    const swiperContainer = document.querySelector(".hero-swiper");

    if (!swiperContainer) return;

    try {
      const heroSwiper = new Swiper(".hero-swiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        loop: true,
        speed: 600,
        coverflowEffect: {
          rotate: 0,
          slideShadows: false,
          depth: 100,
          scale: 0.95,
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      });

      return heroSwiper;
    } catch (error) {
      console.error("❌ Error initializing new Swiper:", error);
    }
  }
})();

/* ============ Logos Slider ============ */
document.addEventListener("DOMContentLoaded", () => {
  const divContainer = document.createElement("div");
  const logosSliderSectionTitle = document.querySelector(
    ".s-block--logos-slider .container .s-block__title"
  );
  const logosGrid = document.querySelector(
    ".s-block--logos-slider .container div.grid"
  );
  const logosSliderLink = document.querySelector(
    ".s-block--logos-slider .container .s-block__title a.s-block__display-all"
  );
  const logosSliderIcon = document.querySelector(
    ".s-block--logos-slider .container .s-block__title a.s-block__display-all i"
  );
  divContainer.className = "s-block__title_link--wrapper";

  divContainer.appendChild(logosSliderLink);
  divContainer.appendChild(logosSliderIcon);
  if (logosSliderSectionTitle) {
    logosSliderSectionTitle.appendChild(divContainer);
  }
  if (logosSliderIcon) {
    logosSliderIcon.classList.remove("sicon-arrow-left");
    logosSliderIcon.classList.add("sicon-caret-left-circle");
  }

  // add Divider Line
  const logosSliderSection = document.querySelector(
    ".s-block--logos-slider .container"
  );
  const dividerLine = document.createElement("hr");
  dividerLine.className = "divider-line";
  logosSliderSection.insertBefore(dividerLine, logosGrid);
});

/* ============= Best Offers Sliders ================*/
window.addEventListener("load", () => {
  setTimeout(() => {
    let bannersSection = document.querySelector(".s-block--banners");
    let sliderSection = document.querySelector("#best-offers-4-slider");

    if (bannersSection && sliderSection) {
      let sliderTitle = sliderSection.querySelector(".s-slider-block__title");
      let sliderContainer = sliderSection.querySelector(
        "salla-products-slider"
      );

      let newWrapper = document.createElement("section");
      newWrapper.id = "custom-combined-section";
      newWrapper.classList.add("s-block", "container");
      newWrapper.style.cssText = "padding-top: 3rem; padding-bottom: 3rem;";

      bannersSection.parentNode.insertBefore(newWrapper, bannersSection);

      if (sliderTitle) newWrapper.appendChild(sliderTitle);
      newWrapper.appendChild(bannersSection);
      if (sliderContainer) newWrapper.appendChild(sliderContainer);

      if (sliderSection.parentNode)
        sliderSection.parentNode.removeChild(sliderSection);
    }
  }, 1500);
});

/*=========== Handle Product Cards ==========*/
window.addEventListener("load", () => {
  setTimeout(() => {
    const cards = document.querySelectorAll(
      ".s-products-slider-card custom-salla-product-card.s-product-card-entry"
    );

    console.log("Product Cards Found:", cards);

    if (cards && cards.length > 0) {
      cards.forEach((card) => {
        const currencyIcons = card.querySelectorAll(
          ".s-product-card-sale-price .sicon-sar"
        );

        currencyIcons.forEach((icon) => {
          icon.outerHTML = `<span class="sar" style="text-decoration: none;"> ريال</span>`;
        });
      });
    }
  }, 1000);
});

/* ============ Footer & WhatsApp Integration ============ */
document.addEventListener("DOMContentLoaded", () => {
  /* ============ Fix Footer Layout ============ */
  const ulElement = document.querySelector("footer ul");
  const targetContainer = document.querySelector(
    "footer .flex.w-full.flex-col-reverse"
  );

  if (ulElement && targetContainer) {
    targetContainer.appendChild(ulElement);
  }

  /* ============ Inject WhatsApp Button ============ */
  let whatsappButton = document.createElement("a");
  whatsappButton.href = "https://wa.me/966536833010";
  whatsappButton.target = "_blank";
  whatsappButton.classList.add("whatsapp-button");

  let whatsappIcon = document.createElement("img");
  whatsappIcon.src = "https://roaaj.sa/svg-image-1.svg";
  whatsappIcon.alt = "WhatsApp";

  whatsappButton.appendChild(whatsappIcon);
  document.body.appendChild(whatsappButton);
});
