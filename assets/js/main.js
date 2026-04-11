(function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileOverlay = document.querySelector(".mobile-overlay");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const magneticTargets = document.querySelectorAll("[data-magnetic]");

  function setHeaderState() {
    if (!header) {
      return;
    }

    if (window.scrollY > 60) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", setHeaderState, { passive: true });
  setHeaderState();

  if (menuToggle && mobileOverlay) {
    menuToggle.addEventListener("click", function () {
      const opened = menuToggle.classList.toggle("active");
      mobileOverlay.classList.toggle("open", opened);
      menuToggle.setAttribute("aria-expanded", String(opened));
      document.body.style.overflow = opened ? "hidden" : "";
    });

    mobileLinks.forEach(function (link, index) {
      link.style.transitionDelay = `${index * 70}ms`;
      link.addEventListener("click", function () {
        menuToggle.classList.remove("active");
        mobileOverlay.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Magnetic hover pulls buttons toward cursor within bounds.
  magneticTargets.forEach(function (el) {
    const maxMove = Number(el.dataset.magnetic || 15);
    const quickX = window.gsap ? gsap.quickTo(el, "x", { duration: 0.25, ease: "power3.out" }) : null;
    const quickY = window.gsap ? gsap.quickTo(el, "y", { duration: 0.25, ease: "power3.out" }) : null;

    el.addEventListener("pointermove", function (event) {
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      const x = Math.max(-maxMove, Math.min(maxMove, relX * 0.25));
      const y = Math.max(-maxMove, Math.min(maxMove, relY * 0.25));

      if (quickX && quickY) {
        quickX(x);
        quickY(y);
      } else {
        el.style.transform = `translate(${x}px, ${y}px)`;
      }
    });

    el.addEventListener("pointerleave", function () {
      if (quickX && quickY) {
        quickX(0);
        quickY(0);
      } else {
        el.style.transform = "translate(0, 0)";
      }
    });
  });

  const smoothAnchorLinks = document.querySelectorAll("a[href^='#']");
  smoothAnchorLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");
      const target = targetId ? document.querySelector(targetId) : null;
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (!window.gsap) {
    return;
  }

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }
  if (window.MotionPathPlugin) {
    gsap.registerPlugin(MotionPathPlugin);
  }
  if (window.ScrollToPlugin) {
    gsap.registerPlugin(ScrollToPlugin);
  }
  if (window.ScrollSmoother) {
    gsap.registerPlugin(ScrollSmoother);
  }
  if (window.SplitText) {
    gsap.registerPlugin(SplitText);
  }
  if (window.Flip) {
    gsap.registerPlugin(Flip);
  }

  initGlobalPageTransitions();
  initCardStaggerTimelines();
  initFlipCards();
  initVisitPageEnhancements();
  initReservationForm();
  initBrewCustomizer();

  if (!prefersReducedMotion) {
    initSmoothScroller();

    initLogoDraw();
    initNavLinkChars();
    initHeroTimeline();
    initMarquee();
    initBrandAnimations();
    initMotionPathRing();
    initRingsSection();
    initAtmosphere();
    initFinalCta();
    initChevronLoop();
  }

  function initReservationForm() {
    const form = document.querySelector("#reserveForm");
    const message = document.querySelector("#reserveMessage");
    if (!form || !message) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const name = (data.get("name") || "Guest").toString();
      const date = (data.get("date") || "selected date").toString();
      const time = (data.get("time") || "selected time").toString();
      const guests = (data.get("guests") || "selected guests").toString();

      message.textContent = `Reservation request saved for ${name} on ${date} at ${time} for ${guests} guests. Our team will contact you shortly.`;
      form.reset();
    });
  }

  function initBrewCustomizer() {
    const openBtn = document.querySelector("#openBrewCustomizer");
    const modal = document.querySelector("#brewModal");
    const closeTargets = document.querySelectorAll("[data-close-brew-modal]");
    const options = document.querySelectorAll(".brew-option");
    const totalEl = document.querySelector("#brewTotal");

    if (!openBtn || !modal || !options.length || !totalEl) {
      return;
    }

    function updateTotal() {
      const selected = modal.querySelectorAll(".brew-option.active");
      let total = 0;
      selected.forEach(function (option) {
        total += Number(option.dataset.price || 0);
      });
      totalEl.textContent = `Rs. ${total}`;
    }

    openBtn.addEventListener("click", function () {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      updateTotal();
    });

    closeTargets.forEach(function (node) {
      node.addEventListener("click", function () {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      });
    });

    modal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }
    });

    options.forEach(function (option) {
      option.addEventListener("click", function () {
        const group = option.dataset.group;
        if (!group) {
          return;
        }

        const peers = modal.querySelectorAll(`.brew-option[data-group="${group}"]`);
        peers.forEach(function (peer) {
          peer.classList.remove("active");
        });
        option.classList.add("active");
        updateTotal();
      });
    });
  }

  function init3DDecor() {
    const cups = document.querySelectorAll(".cafe-cup");
    const beans = document.querySelectorAll(".cafe-bean");
    const latteRings = document.querySelectorAll(".cafe-latte-ring");
    const steamLines = document.querySelectorAll(".steam");

    cups.forEach(function (cup, index) {
      gsap.to(cup, {
        rotateY: "+=18",
        rotateX: "+=10",
        duration: 4.2 + index,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
      gsap.to(cup, {
        y: -12,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    });

    beans.forEach(function (bean, index) {
      gsap.to(bean, {
        rotateZ: "+=20",
        duration: 3.4 + index,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
      gsap.to(bean, {
        y: -14,
        x: 10,
        duration: 4.2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    });

    latteRings.forEach(function (ring, index) {
      gsap.to(ring, {
        rotateZ: "+=360",
        duration: 10 + index,
        repeat: -1,
        ease: "none"
      });
    });

    steamLines.forEach(function (steam, index) {
      gsap.to(steam, {
        y: -16,
        opacity: 0.2,
        duration: 1.6 + index * 0.2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    });
  }

  function initSmoothScroller() {
    if (window.ScrollSmoother && document.querySelector("#smooth-wrapper")) {
      ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.5,
        effects: true
      });
      return;
    }

    if (!window.Lenis) {
      return;
    }

    const lenis = new Lenis({
      smoothWheel: true,
      lerp: 0.085,
      duration: 1.2,
      wheelMultiplier: 0.9
    });

    lenis.on("scroll", function () {
      if (window.ScrollTrigger) {
        ScrollTrigger.update();
      }
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  function initGlobalPageTransitions() {
    const stage = document.querySelector("main") || document.querySelector("#smooth-content") || document.body;

    gsap.from(stage, {
      autoAlpha: 0,
      y: 20,
      duration: 0.55,
      ease: "power2.out",
      clearProps: "opacity,visibility,transform"
    });

    const links = document.querySelectorAll("a[href]");
    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        const href = link.getAttribute("href");
        if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
          return;
        }
        if (link.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }

        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin || url.pathname === window.location.pathname) {
          return;
        }

        event.preventDefault();
        gsap.to(stage, {
          autoAlpha: 0,
          y: -16,
          duration: 0.35,
          ease: "power2.in",
          onComplete: function () {
            window.location.href = url.href;
          }
        });
      });
    });
  }

  function initCardStaggerTimelines() {
    if (!window.ScrollTrigger) {
      return;
    }

    const grids = document.querySelectorAll(".page-grid");
    grids.forEach(function (grid) {
      const cards = grid.querySelectorAll(".page-card");
      if (!cards.length) {
        return;
      }

      gsap.timeline({
        scrollTrigger: {
          trigger: grid,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }).from(cards, {
        y: 44,
        autoAlpha: 0,
        duration: 0.62,
        stagger: 0.11,
        ease: "power2.out"
      });
    });

    const ringCards = document.querySelectorAll(".rings-carousel .ring-card");
    if (!ringCards.length) {
      return;
    }

    gsap.timeline({
      scrollTrigger: {
        trigger: ".rings",
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    }).from(ringCards, {
      y: 38,
      autoAlpha: 0,
      duration: 0.6,
      stagger: 0.09,
      ease: "power2.out"
    });
  }

  function initFlipCards() {
    const grid = document.querySelector(".page-grid");
    const cards = grid ? Array.from(grid.querySelectorAll(".page-card")) : [];
    if (!grid || !cards.length) {
      return;
    }

    let activeCard = null;

    cards.forEach(function (card) {
      if (!card.hasAttribute("tabindex")) {
        card.setAttribute("tabindex", "0");
      }
      card.setAttribute("role", "button");
      card.setAttribute("aria-expanded", "false");

      function toggleCard() {
        const state = window.Flip ? Flip.getState(cards) : null;
        const shouldOpen = activeCard !== card;
        activeCard = shouldOpen ? card : null;

        grid.classList.toggle("focus-mode", Boolean(activeCard));
        cards.forEach(function (item) {
          const featured = item === activeCard;
          item.classList.toggle("is-featured", featured);
          item.classList.toggle("is-dimmed", Boolean(activeCard) && !featured);
          item.setAttribute("aria-expanded", featured ? "true" : "false");
        });

        if (state && window.Flip) {
          Flip.from(state, {
            duration: 0.65,
            ease: "power2.inOut",
            absolute: true,
            nested: true,
            onEnter: function (elements) {
              gsap.fromTo(elements, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 });
            },
            onLeave: function (elements) {
              gsap.to(elements, { autoAlpha: 0, duration: 0.25 });
            }
          });
        }
      }

      card.addEventListener("click", toggleCard);
      card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleCard();
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !activeCard) {
        return;
      }

      const state = window.Flip ? Flip.getState(cards) : null;
      activeCard = null;
      grid.classList.remove("focus-mode");
      cards.forEach(function (card) {
        card.classList.remove("is-featured", "is-dimmed");
        card.setAttribute("aria-expanded", "false");
      });

      if (state && window.Flip) {
        Flip.from(state, {
          duration: 0.55,
          ease: "power2.out",
          absolute: true,
          nested: true
        });
      }
    });
  }

  function splitCharsFallback(selector) {
    const elements = document.querySelectorAll(selector);
    return Array.from(elements).map(function (el) {
      const text = el.textContent || "";
      el.textContent = "";
      const chars = text.split("").map(function (char) {
        const span = document.createElement("span");
        span.textContent = char === " " ? "\u00A0" : char;
        span.style.display = "inline-block";
        el.appendChild(span);
        return span;
      });
      return { element: el, chars: chars };
    });
  }

  function splitWordsFallback(selector) {
    const elements = document.querySelectorAll(selector);
    return Array.from(elements).map(function (el) {
      const text = el.textContent || "";
      const words = text.split(/\s+/).filter(Boolean);
      el.textContent = "";
      const nodes = words.map(function (word, index) {
        const span = document.createElement("span");
        span.textContent = word;
        span.style.display = "inline-block";
        el.appendChild(span);
        if (index < words.length - 1) {
          el.appendChild(document.createTextNode(" "));
        }
        return span;
      });
      return { element: el, words: nodes };
    });
  }

  function initLogoDraw() {
    const paths = document.querySelectorAll(".logo-path");
    paths.forEach(function (path) {
      const length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length);
      gsap.to(path, { strokeDashoffset: 0, duration: 1.2, ease: "power2.out" });
    });
  }

  function initNavLinkChars() {
    const navWords = window.SplitText
      ? Array.from(document.querySelectorAll(".nav-link span")).map(function (node) {
          const split = new SplitText(node, { type: "chars" });
          return split.chars;
        })
      : splitCharsFallback(".nav-link span").map(function (x) {
          return x.chars;
        });

    navWords.forEach(function (chars, idx) {
      const link = document.querySelectorAll(".nav-link")[idx];
      if (!link) {
        return;
      }
      link.addEventListener("mouseenter", function () {
        gsap.to(chars, {
          y: function (i) {
            return i % 2 === 0 ? -6 : 6;
          },
          color: "#c07d3a",
          duration: 0.25,
          stagger: 0.015,
          ease: "power1.out"
        });
      });

      link.addEventListener("mouseleave", function () {
        gsap.to(chars, {
          y: 0,
          color: "#f5ecd7",
          duration: 0.25,
          stagger: 0.01,
          ease: "power1.out"
        });
      });
    });
  }

  function initHeroTimeline() {
    const title = document.querySelector(".hero-title");
    const subtitle = document.querySelector(".hero-subtitle");
    const actions = document.querySelectorAll(".hero-actions .primary-btn, .hero-actions .secondary-btn");

    if (!title) {
      return;
    }

    const splitTitle = window.SplitText ? new SplitText(title, { type: "chars,lines" }) : null;
    const chars = splitTitle ? splitTitle.chars : splitCharsFallback(".hero-title")[0].chars;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(chars, {
      y: 80,
      autoAlpha: 0,
      duration: 1.4,
      stagger: 0.03
    })
      .from(
        subtitle,
        {
          y: 18,
          autoAlpha: 0,
          duration: 0.8
        },
        "-=0.8"
      )
      .from(
        actions,
        {
          y: 30,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.1
        },
        "-=0.45"
      );
  }

  function initChevronLoop() {
    const chevron = document.querySelector(".scroll-indicator");
    if (!chevron) {
      return;
    }

    gsap.to(chevron, {
      y: 12,
      duration: 1.1,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }

  function initMarquee() {
    const track = document.querySelector(".marquee-track");
    if (!track) {
      return;
    }

    const clone = track.cloneNode(true);
    track.parentElement.appendChild(clone);
    clone.setAttribute("aria-hidden", "true");

    const loop = gsap.to([track, clone], {
      xPercent: -50,
      duration: 30,
      ease: "none",
      repeat: -1
    });

    const marquee = document.querySelector(".marquee");
    if (!marquee) {
      return;
    }

    marquee.addEventListener("mouseenter", function () {
      loop.pause();
    });
    marquee.addEventListener("mouseleave", function () {
      loop.play();
    });
  }

  function initBrandAnimations() {
    const brandTitle = document.querySelector(".brand-title");
    const monogramPaths = document.querySelectorAll(".brand-monogram path");
    const copyWords = document.querySelectorAll(".brand-copy .word");

    if (brandTitle && window.ScrollTrigger) {
      gsap.fromTo(
        brandTitle,
        { scale: 0.6 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".brand-title-wrap",
            start: "top 85%",
            end: "+=200",
            scrub: true,
            pin: true
          }
        }
      );
    }

    monogramPaths.forEach(function (path) {
      const len = path.getTotalLength();
      path.style.strokeDasharray = String(len);
      path.style.strokeDashoffset = String(len);
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".brand-monogram",
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      });
    });

    copyWords.forEach(function (word) {
      word.addEventListener("mouseenter", function () {
        gsap.to(word, { color: "#c07d3a", duration: 0.2 });
      });
      word.addEventListener("mouseleave", function () {
        gsap.to(word, { color: "#1c0a00", duration: 0.2 });
      });
    });
  }

  function initMotionPathRing() {
    const traveler = document.querySelector(".ring-traveler");
    const steamLines = traveler ? traveler.querySelectorAll(".traveler-steam") : [];
    const path = document.querySelector("#brandMotionPath");
    if (!traveler || !path || !window.MotionPathPlugin) {
      return;
    }

    gsap.to(traveler, {
      duration: 4,
      repeat: -1,
      ease: "none",
      motionPath: {
        path: path,
        align: path,
        autoRotate: false,
        alignOrigin: [0.5, 0.5]
      }
    });

    steamLines.forEach(function (steam, index) {
      gsap.to(steam, {
        y: -7,
        opacity: 0.25,
        duration: 1.2 + index * 0.1,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    });
  }

  function initVisitPageEnhancements() {
    const swiperRoot = document.querySelector(".reserve-swiper");
    const timelineItems = document.querySelectorAll(".timeline-item");

    if (swiperRoot && window.Swiper) {
      // Coverflow gives a tactile, premium browsing feel for reservation highlights.
      new Swiper(swiperRoot, {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        loop: true,
        speed: 900,
        slidesPerView: 1.08,
        spaceBetween: 12,
        autoplay: {
          delay: 2600,
          disableOnInteraction: false
        },
        coverflowEffect: {
          rotate: 0,
          stretch: 0,
          depth: 120,
          modifier: 1.2,
          slideShadows: true
        },
        pagination: {
          el: ".reserve-swiper .swiper-pagination",
          clickable: true
        },
        navigation: {
          nextEl: ".reserve-swiper .swiper-button-next",
          prevEl: ".reserve-swiper .swiper-button-prev"
        },
        breakpoints: {
          768: {
            slidesPerView: 1.5,
            spaceBetween: 18
          },
          1100: {
            slidesPerView: 2.15,
            spaceBetween: 24
          }
        }
      });
    }

    if (prefersReducedMotion || !window.ScrollTrigger || !timelineItems.length) {
      return;
    }

    gsap.from(timelineItems, {
      y: 34,
      autoAlpha: 0,
      duration: 0.65,
      stagger: 0.14,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".reserve-timeline-section",
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  }

  function initRingsSection() {
    const carousel = document.querySelector(".rings-carousel");
    const cards = document.querySelectorAll(".ring-card");
    const features = document.querySelectorAll(".ring-features li");

    if (!carousel || !window.ScrollTrigger) {
      return;
    }

    if (!isMobile) {
      const travelDistance = () => Math.max(0, carousel.scrollWidth - window.innerWidth + 40);

      if (travelDistance() > 0) {
        gsap.to(carousel, {
          x: function () {
            return -travelDistance();
          },
          ease: "none",
          scrollTrigger: {
            trigger: ".rings-pin",
            start: "top top",
            end: function () {
              return "+=" + Math.max(320, travelDistance());
            },
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true
          }
        });
      } else {
        gsap.set(carousel, { x: 0 });
      }

      makeCarouselDraggable(carousel);

      cards.forEach(function (card) {
        initCardTilt(card);
      });
    }

    gsap.fromTo(
      features,
      { x: -48, autoAlpha: 0 },
      {
        x: 0,
        autoAlpha: 1,
        stagger: 0.15,
        duration: 0.65,
        scrollTrigger: {
          trigger: ".ring-features",
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }

  function makeCarouselDraggable(carousel) {
    let startX = 0;
    let baseX = 0;
    let active = false;

    function currentX() {
      const x = gsap.getProperty(carousel, "x");
      return typeof x === "number" ? x : 0;
    }

    carousel.addEventListener("pointerdown", function (event) {
      active = true;
      startX = event.clientX;
      baseX = currentX();
      carousel.setPointerCapture(event.pointerId);
    });

    carousel.addEventListener("pointermove", function (event) {
      if (!active) {
        return;
      }
      const dx = event.clientX - startX;
      gsap.to(carousel, { x: baseX + dx, duration: 0.2, overwrite: "auto" });
    });

    function stopDrag(event) {
      if (!active) {
        return;
      }
      active = false;
      if (event && typeof event.pointerId === "number") {
        carousel.releasePointerCapture(event.pointerId);
      }
      const minX = -Math.max(0, carousel.scrollWidth - window.innerWidth + 40);
      const bounded = Math.max(minX, Math.min(0, currentX()));
      gsap.to(carousel, { x: bounded, duration: 0.55, ease: "power3.out" });
    }

    carousel.addEventListener("pointerup", stopDrag);
    carousel.addEventListener("pointercancel", stopDrag);
    carousel.addEventListener("pointerleave", stopDrag);
  }

  function initCardTilt(card) {
    const highlight = card.querySelector(".card-highlight");

    card.addEventListener("pointermove", function (event) {
      const rect = card.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;
      const rotateY = (relX - 0.5) * 24;
      const rotateX = -(relY - 0.5) * 24;

      gsap.to(card, {
        rotateY: rotateY,
        rotateX: rotateX,
        transformPerspective: 800,
        transformOrigin: "center",
        duration: 0.25,
        ease: "power2.out"
      });

      if (highlight) {
        gsap.to(highlight, {
          x: relX * rect.width,
          y: relY * rect.height,
          opacity: 1,
          duration: 0.2,
          ease: "power2.out"
        });
      }
    });

    card.addEventListener("pointerleave", function () {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.45,
        ease: "power3.out"
      });

      if (highlight) {
        gsap.to(highlight, { opacity: 0, duration: 0.25 });
      }
    });
  }

  function initAtmosphere() {
    const rows = document.querySelectorAll(".atmo-row");

    rows.forEach(function (row) {
      const imageInner = row.querySelector(".atmo-image .inner");
      const quote = row.querySelector(".atmo-text");

      if (imageInner && window.ScrollTrigger) {
        gsap.fromTo(
          imageInner,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          }
        );
      }

      if (quote) {
        const split = window.SplitText ? new SplitText(quote, { type: "words" }) : splitWordsFallback(".atmo-text")[0];
        const words = window.SplitText ? split.words : split.words;

        gsap.fromTo(
          words,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.05,
            duration: 0.45,
            scrollTrigger: {
              trigger: quote,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });

    const strip = document.querySelector(".atmo-strip");
    const cursor = document.querySelector(".trail-cursor");
    if (!strip || !cursor || isMobile) {
      return;
    }

    const moveX = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3.out" });
    const moveY = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3.out" });

    strip.addEventListener("mouseenter", function () {
      gsap.to(cursor, { opacity: 0.92, duration: 0.2 });
    });

    strip.addEventListener("mousemove", function (event) {
      moveX(event.clientX - 100);
      moveY(event.clientY - 100);
    });

    strip.addEventListener("mouseleave", function () {
      gsap.to(cursor, { opacity: 0, duration: 0.25 });
    });
  }

  function initFinalCta() {
    const section = document.querySelector(".final-cta");
    const title = document.querySelector(".final-title");
    const copy = document.querySelectorAll(".final-copy, .final-actions");
    const underlinePath = document.querySelector(".final-underline path");
    const toTop = document.querySelector(".to-top-btn");

    if (!section || !title || !window.ScrollTrigger) {
      return;
    }

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const split = window.SplitText ? new SplitText(title, { type: "chars" }) : splitCharsFallback(".final-title")[0];
    const chars = window.SplitText ? split.chars : split.chars;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

    tl.from(section, { autoAlpha: 0, duration: 0.3 })
      .from(chars, {
        y: 60,
        autoAlpha: 0,
        stagger: 0.04,
        duration: 0.52
      }, 0.3)
      .from(copy, {
        y: 20,
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.18
      }, 1.0);

    if (underlinePath) {
      const length = underlinePath.getTotalLength();
      underlinePath.style.strokeDasharray = String(length);
      underlinePath.style.strokeDashoffset = String(length);
      tl.to(
        underlinePath,
        {
          strokeDashoffset: 0,
          duration: 0.7,
          ease: "power2.out"
        },
        0.8
      );
    }
  }

  function initHeroParticles(maxCount) {
    const canvas = document.querySelector(".particle-canvas");
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const particles = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("mousemove", function (event) {
      if (particles.length < maxCount) {
        particles.push({
          x: event.clientX,
          y: event.clientY,
          life: 1,
          radius: 8
        });
      }
    });

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life -= 0.03;
        p.radius *= 0.98;

        if (p.life <= 0 || p.radius <= 0.5) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.fillStyle = `rgba(245, 236, 215, ${Math.max(0, p.life)})`;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    draw();
  }
})();
