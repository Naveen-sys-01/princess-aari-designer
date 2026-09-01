(() => {
  "use strict";

  /* ---------- Navbar scroll effect ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Hero photo carousel (auto-rotate every 5s) ---------- */
  const heroCarousel = document.getElementById("heroCarousel");
  if (heroCarousel) {
    const slides = Array.from(heroCarousel.querySelectorAll(".hero-slide"));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (slides.length > 1 && !prefersReducedMotion) {
      let current = 0;
      let rotateTimer = null;

      function goToSlide(index) {
        slides[current].classList.remove("active");
        current = index;
        slides[current].classList.add("active");
      }

      function nextSlide() {
        goToSlide((current + 1) % slides.length);
      }

      function startRotation() {
        stopRotation();
        rotateTimer = setInterval(nextSlide, 5000);
      }

      function stopRotation() {
        if (rotateTimer) clearInterval(rotateTimer);
      }

      startRotation();

      /* Pause while the tab is hidden, resume when it's visible again */
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) stopRotation();
        else startRotation();
      });

      /* Pause on hover/focus so people can look at one photo, resume after */
      heroCarousel.addEventListener("mouseenter", stopRotation);
      heroCarousel.addEventListener("mouseleave", startRotation);
    }
  }

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  function closeMobileMenu() {
    mobileMenu.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }

  hamburger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  /* ---------- Smooth scroll for in-page links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- Gallery filter ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".m-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      items.forEach((item) => {
        const match = filter === "all" || item.dataset.cat === filter;
        item.style.transition = "opacity 0.3s ease";
        if (match) {
          item.classList.remove("hide");
          requestAnimationFrame(() => (item.style.opacity = "1"));
        } else {
          item.style.opacity = "0";
          setTimeout(() => item.classList.add("hide"), 280);
        }
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  const lbCounter = document.getElementById("lbCounter");

  let currentGallery = [];
  let currentIndex = 0;

  function getVisibleGalleryImages() {
    return Array.from(items)
      .filter((item) => !item.classList.contains("hide"))
      .map((item) => item.querySelector("img"));
  }

  function openLightbox(index) {
    currentGallery = getVisibleGalleryImages();
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function updateLightbox() {
    const img = currentGallery[currentIndex];
    if (!img) return;
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCounter.textContent = `${currentIndex + 1} / ${currentGallery.length}`;
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    updateLightbox();
  }
  function showNext() {
    currentIndex = (currentIndex + 1) % currentGallery.length;
    updateLightbox();
  }

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const visible = getVisibleGalleryImages();
      const img = item.querySelector("img");
      const idx = visible.indexOf(img);
      openLightbox(idx === -1 ? 0 : idx);
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", showPrev);
  lbNext.addEventListener("click", showNext);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });

  /* basic swipe support for mobile */
  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });
  lightbox.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx > 0) showPrev();
      else showNext();
    }
  });
})();
