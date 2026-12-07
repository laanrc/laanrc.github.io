"use strict";

function setCurrentYear() {
  const yearEl = document.querySelector(".year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function setupNavigation() {
  const btnNavEl = document.querySelector(".btn-mobile-nav");
  const headerEl = document.querySelector(".header");

  if (btnNavEl && headerEl) {
    btnNavEl.addEventListener("click", function () {
      headerEl.classList.toggle("nav-open");
    });
  }

  document.querySelectorAll("a:link").forEach(function (link) {
    link.addEventListener("click", function (e) {
      const href = link.getAttribute("href");

      if (href && href.startsWith("#")) {
        e.preventDefault();

        if (href === "#") {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        } else {
          const sectionEl = document.querySelector(href);

          if (sectionEl) {
            sectionEl.scrollIntoView({
              behavior: "smooth",
            });
          }
        }
      }

      if (link.classList.contains("main-nav-link")) {
        headerEl?.classList.remove("nav-open");
      }
    });
  });
}

function setupStickyNavigation() {
  const sectionHeroEl = document.querySelector(".section-hero");

  if (sectionHeroEl) {
    const observer = new IntersectionObserver(
      function (entries) {
        if (!entries[0].isIntersecting) {
          document.body.classList.add("sticky");
        } else {
          document.body.classList.remove("sticky");
        }
      },
      {
        root: null,
        threshold: 0,
        rootMargin: "-80px",
      }
    );

    observer.observe(sectionHeroEl);
  }
}

function checkFlexGap() {
  const flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";

  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));

  document.body.appendChild(flex);

  const isSupported = flex.scrollHeight === 1;
  flex.remove();

  if (!isSupported) {
    document.body.classList.add("no-flexbox-gap");
  }
}

setCurrentYear();
setupNavigation();
setupStickyNavigation();
checkFlexGap();