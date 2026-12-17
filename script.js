/**
 * HULKY AUTOMOTIVE — Scroll-Driven Parallax & Interactive Script
 * Sections:
 *  1. Page-load intro overlay cleanup
 *  2. Mobile navigation drawer
 *  3. Scroll progress bar, smart hide/show navbar & active scroll-spy
 *  4. Scroll-reveal observer (fade-rise, gallery clip-mask, hiring slide-in)
 *  5. rAF multi-layer parallax, opposing marquee, sticky story strip & watermarks
 *  6. Desktop-only 3D service card tilt & neon cursor glow
 *  7. Service card dropdown pre-select & WhatsApp booking form
 */

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "919539256336";

  /* === CROSS-BROWSER FIXES === */
  const safeMatchMedia = (query) =>
    typeof window.matchMedia === "function"
      ? window.matchMedia(query)
      : { matches: false };

  const reducedMotionQuery = safeMatchMedia("(prefers-reduced-motion: reduce)");
  const desktopHoverQuery = safeMatchMedia("(hover: hover) and (pointer: fine)");

  const root = document.documentElement;
  const pageIntro = document.getElementById("pageIntro");
  const siteHeader = document.querySelector(".site-header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  /* ========================================================================
     1. PAGE-LOAD INTRO OVERLAY CLEANUP
     ======================================================================== */
  if (pageIntro) {
    if (reducedMotionQuery.matches) {
      pageIntro.classList.add("is-done");
    } else {
      window.setTimeout(() => {
        pageIntro.classList.add("is-done");
      }, 1500);
    }
  }

  /* ========================================================================
     2. MOBILE NAVIGATION DRAWER
     ======================================================================== */
  const closeNavMenu = () => {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    navMenu.classList.remove("is-open");
    if (siteHeader) siteHeader.classList.remove("menu-open");
  };

  const toggleNavMenu = () => {
    if (!navToggle || !navMenu) return;
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    navToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    navMenu.classList.toggle("is-open", !isExpanded);
    if (siteHeader) siteHeader.classList.toggle("menu-open", !isExpanded);
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", toggleNavMenu);

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNavMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeNavMenu();
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeNavMenu();
      }
    });
  }

  /* ========================================================================
     3. SCROLL PROGRESS BAR, SMART NAVBAR & SCROLL-SPY
     ======================================================================== */
  let lastScrollY = window.scrollY;

  const updateNavbarAndProgress = (scrollY) => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
    root.style.setProperty("--scroll-progress", progress.toFixed(4));

    if (siteHeader) {
      const isMenuOpen = navMenu && navMenu.classList.contains("is-open");
      siteHeader.classList.toggle("scrolled", scrollY > 24);

      if (isMenuOpen || scrollY <= 110) {
        siteHeader.classList.remove("is-hidden");
      } else if (scrollY > lastScrollY + 6) {
        siteHeader.classList.add("is-hidden");
      } else if (scrollY < lastScrollY - 6) {
        siteHeader.classList.remove("is-hidden");
      }
    }

    lastScrollY = scrollY;
  };

  const sections = document.querySelectorAll("main section[id]");
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-42% 0px -50% 0px" }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ========================================================================
     4. SCROLL-REVEAL ANIMATIONS (Fade-Rise, Gallery Mask & Hiring Slide-In)
     ======================================================================== */
  const revealTargets = document.querySelectorAll(".reveal, .reveal-mask, .reveal-slide-left");
  if (revealTargets.length) {
    if ("IntersectionObserver" in window && !reducedMotionQuery.matches) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
      );

      revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ========================================================================
     5. rAF MULTI-LAYER PARALLAX, MARQUEES, STORYTELLING & WATERMARKS
     ======================================================================== */
  const heroSection = document.getElementById("home");
  const whySection = document.getElementById("why-us");
  const storyPills = document.querySelectorAll(".story-pill[data-story-index]");
  const whyCards = document.querySelectorAll(".why-card[data-why-index]");
  const galleryWraps = document.querySelectorAll(".gallery-parallax-wrap");
  const bgWords = document.querySelectorAll(".section-bg-word");
  const parallaxDividers = document.querySelectorAll("[data-parallax-divider]");

  let currentScroll = window.scrollY;
  let targetScroll = window.scrollY;
  let scrollRafId = null;

  const readCssNumber = (varName, fallback) => {
    const val = parseFloat(getComputedStyle(root).getPropertyValue(varName));
    return Number.isFinite(val) ? val : fallback;
  };

  const applyScrollEffects = (smoothY) => {
    const vh = window.innerHeight || 800;

    if (reducedMotionQuery.matches) return;

    // 5A. Hero Multi-Layer Parallax & Content Fade
    if (heroSection) {
      const heroHeight = heroSection.offsetHeight || vh;
      const clampedHeroY = Math.min(Math.max(smoothY, 0), heroHeight);
      const heroRatio = clampedHeroY / heroHeight;

      const bgStrength = readCssNumber("--parallax-bg-strength", 0.28);
      const streaksStrength = readCssNumber("--parallax-streaks-strength", 0.48);
      const contentStrength = readCssNumber("--parallax-content-strength", 0.16);

      root.style.setProperty("--px-hero-bg", `${(clampedHeroY * bgStrength).toFixed(2)}px`);
      root.style.setProperty("--px-hero-streaks", `${(-clampedHeroY * streaksStrength).toFixed(2)}px`);
      root.style.setProperty("--px-hero-content", `${(-clampedHeroY * contentStrength).toFixed(2)}px`);
      root.style.setProperty("--hero-content-opacity", Math.max(0.12, 1 - heroRatio * 1.15).toFixed(3));
    }

    // 5B. Why Choose Us: Opposing Horizontal Outlined Marquees + Sticky Story Sync
    if (whySection) {
      const rect = whySection.getBoundingClientRect();
      const totalTravel = vh + rect.height;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / totalTravel));
      const marqueeRange = readCssNumber("--marquee-intensity", 140);
      const shift = (progress - 0.5) * 2 * marqueeRange;

      root.style.setProperty("--marquee-left", `${(-shift).toFixed(2)}px`);
      root.style.setProperty("--marquee-right", `${shift.toFixed(2)}px`);

      if (storyPills.length) {
        const storyProgress = Math.min(0.999, Math.max(0, (vh * 0.55 - rect.top) / Math.max(1, rect.height * 0.72)));
        const activeStoryIdx = Math.min(storyPills.length - 1, Math.floor(storyProgress * storyPills.length));

        storyPills.forEach((pill, idx) => {
          pill.classList.toggle("is-active", idx === activeStoryIdx);
        });
        whyCards.forEach((card, idx) => {
          card.classList.toggle("is-story-focus", rect.top < vh * 0.7 && rect.bottom > vh * 0.25 && idx === activeStoryIdx);
        });
      }
    }

    // 5C. Gallery Inner Frame Parallax
    if (galleryWraps.length) {
      const galleryRange = readCssNumber("--gallery-parallax-range", 24);
      galleryWraps.forEach((wrap) => {
        const frame = wrap.parentElement;
        if (!frame) return;
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.5);
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        wrap.style.setProperty("--gallery-shift", `${(clamped * galleryRange).toFixed(2)}px`);
      });
    }

    // 5D. Background Watermark Words Horizontal Drift
    if (bgWords.length) {
      const wordRange = readCssNumber("--bg-word-range", 90);
      bgWords.forEach((word) => {
        const parent = word.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const progress = (vh - rect.top) / (vh + rect.height) - 0.5;
        const dir = word.dataset.parallaxWord === "right" ? -1 : 1;
        word.style.setProperty("--bg-word-x", `${(progress * wordRange * dir).toFixed(2)}px`);
      });
    }

    // 5E. Angled Section Dividers Subtle Vertical Parallax
    if (parallaxDividers.length) {
      const divRange = readCssNumber("--divider-parallax-range", 18);
      parallaxDividers.forEach((div) => {
        const rect = div.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > vh + 80) return;
        const offset = (rect.top / vh - 0.5) * divRange;
        const dir = Number(div.dataset.parallaxDivider) || 1;
        div.style.setProperty("--divider-shift", `${(offset * dir * 0.4).toFixed(2)}px`);
      });
    }
  };

  const runScrollTick = () => {
    const diff = targetScroll - currentScroll;
    // Lightweight inertia damping (snappy 0.18 lerp)
    currentScroll = Math.abs(diff) < 0.25 ? targetScroll : currentScroll + diff * 0.18;

    applyScrollEffects(currentScroll);

    if (Math.abs(targetScroll - currentScroll) >= 0.25 && !reducedMotionQuery.matches) {
      scrollRafId = window.requestAnimationFrame(runScrollTick);
    } else {
      scrollRafId = null;
    }
  };

  const onScroll = () => {
    targetScroll = window.scrollY;
    updateNavbarAndProgress(targetScroll);

    if (!reducedMotionQuery.matches && scrollRafId === null) {
      scrollRafId = window.requestAnimationFrame(runScrollTick);
    }
  };

  updateNavbarAndProgress(window.scrollY);
  applyScrollEffects(window.scrollY);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => applyScrollEffects(window.scrollY), { passive: true });

  /* ========================================================================
     6. DESKTOP-ONLY 3D SERVICE CARD TILT & NEON CURSOR GLOW
     ======================================================================== */
  const isDesktopInteractive = () =>
    desktopHoverQuery.matches && window.innerWidth >= 768 && !reducedMotionQuery.matches;

  const tiltCards = document.querySelectorAll("[data-tilt-card]");
  tiltCards.forEach((card) => {
    let cardRaf = null;
    let pointerX = 0;
    let pointerY = 0;

    const updateTilt = () => {
      cardRaf = null;
      if (!isDesktopInteractive()) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = (pointerX - rect.left) / rect.width;
      const relY = (pointerY - rect.top) / rect.height;
      const maxDeg = readCssNumber("--tilt-max-deg", 7);

      const rotateY = (relX - 0.5) * 2 * maxDeg;
      const rotateX = (0.5 - relY) * 2 * maxDeg;

      card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      card.style.setProperty("--glow-x", `${(relX * 100).toFixed(1)}%`);
      card.style.setProperty("--glow-y", `${(relY * 100).toFixed(1)}%`);
    };

    card.addEventListener("mousemove", (event) => {
      if (!isDesktopInteractive()) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      card.classList.add("is-tilting");
      if (cardRaf === null) {
        cardRaf = window.requestAnimationFrame(updateTilt);
      }
    });

    card.addEventListener("mouseleave", () => {
      if (cardRaf !== null) {
        window.cancelAnimationFrame(cardRaf);
        cardRaf = null;
      }
      card.classList.remove("is-tilting");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });

  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow) {
    let cursorX = -500;
    let cursorY = -500;
    let glowX = -500;
    let glowY = -500;
    let cursorRaf = null;

    const animateCursorGlow = () => {
      glowX += (cursorX - glowX) * 0.2;
      glowY += (cursorY - glowY) * 0.2;
      cursorGlow.style.setProperty("--cursor-x", `${glowX.toFixed(1)}px`);
      cursorGlow.style.setProperty("--cursor-y", `${glowY.toFixed(1)}px`);

      if (Math.abs(cursorX - glowX) > 0.4 || Math.abs(cursorY - glowY) > 0.4) {
        cursorRaf = window.requestAnimationFrame(animateCursorGlow);
      } else {
        cursorRaf = null;
      }
    };

    document.addEventListener(
      "mousemove",
      (event) => {
        if (!isDesktopInteractive()) {
          cursorGlow.classList.remove("is-active");
          return;
        }
        cursorX = event.clientX;
        cursorY = event.clientY;
        cursorGlow.classList.add("is-active");
        if (cursorRaf === null) {
          cursorRaf = window.requestAnimationFrame(animateCursorGlow);
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      cursorGlow.classList.remove("is-active");
    });
  }

  /* ========================================================================
     7. SERVICE CARD PRE-SELECT & WHATSAPP ENQUIRY FORM
     ======================================================================== */
  const serviceSelect = document.getElementById("serviceSelect");
  const serviceQuickLinks = document.querySelectorAll("[data-select-service]");

  serviceQuickLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const selectedService = link.getAttribute("data-select-service");
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
        serviceSelect.classList.remove("is-invalid");
      }
    });
  });

  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");

  if (bookingForm) {
    const nameInput = document.getElementById("customerName");
    const phoneInput = document.getElementById("customerPhone");
    const vehicleInput = document.getElementById("vehicleModel");
    const messageInput = document.getElementById("customerMessage");

    const requiredInputs = [nameInput, phoneInput, vehicleInput, serviceSelect].filter(Boolean);
    requiredInputs.forEach((input) => {
      input.addEventListener("input", () => input.classList.remove("is-invalid"));
      input.addEventListener("change", () => input.classList.remove("is-invalid"));
    });

    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = nameInput ? nameInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const vehicle = vehicleInput ? vehicleInput.value.trim() : "";
      const service = serviceSelect ? serviceSelect.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      let hasError = false;
      requiredInputs.forEach((input) => {
        if (!input.value.trim()) {
          input.classList.add("is-invalid");
          hasError = true;
        }
      });

      if (hasError) {
        if (formFeedback) {
          formFeedback.textContent = "Please fill in your name, phone, vehicle, and service.";
          formFeedback.classList.add("is-error");
        }
        return;
      }

      const lines = [
        "Hello HULKY AUTOMOTIVE! I would like to book / enquire about a service:",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Vehicle: ${vehicle}`,
        `Service: ${service}`,
      ];

      if (message) {
        lines.push(`Message: ${message}`);
      }

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

      if (formFeedback) {
        formFeedback.classList.remove("is-error");
        formFeedback.innerHTML = `Opening WhatsApp with your enquiry details... If it did not open, <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">click here to send on WhatsApp</a>.`;
      }

      /* === CROSS-BROWSER FIXES: Reliable WhatsApp launch on mobile & desktop === */
      const openedWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      if (!openedWindow && !desktopHoverQuery.matches) {
        window.location.href = whatsappUrl;
      }
    });
  }

  /* ========================================================================
     8. === CROSS-BROWSER FIXES === GOOGLE MAP TOUCH SCROLL-TRAP GUARD
     ======================================================================== */
  const mapWrapper = document.getElementById("mapWrapper");
  const mapTouchGuard = document.getElementById("mapTouchGuard");

  if (mapWrapper && mapTouchGuard) {
    mapTouchGuard.addEventListener("click", () => {
      mapWrapper.classList.add("is-interactive");
    });

    document.addEventListener("click", (event) => {
      if (mapWrapper.classList.contains("is-interactive") && !mapWrapper.contains(event.target)) {
        mapWrapper.classList.remove("is-interactive");
      }
    });
  }
});
