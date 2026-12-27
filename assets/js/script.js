
import { initPortfolioCarousel } from "./portfolio-carousel.js";

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("is-ready");
  // ==========================================
  // 1. SELECT ELEMENTS
  // ==========================================
  const header = document.querySelector(".site-header, header[data-header], header");

  const progressBar = document.querySelector(
    ".scroll-progress, #scroll-progress, .progress-bar"
  );

  const backToTop = document.querySelector(
    ".back-to-top, #back-to-top"
  );

  const menuToggle = document.querySelector(
    ".menu-toggle, .hamburger, #menu-toggle"
  );

  const navMenu = document.querySelector(
    "#nav-panel, .nav-panel, .nav-links, .nav-menu, #nav-menu"
  );

  const profileImage = document.querySelector(".portrait-image");
  const profileFallback = document.querySelector(".portrait-fallback");

  if (profileImage && profileFallback) {
    const showProfileFallback = () => {
      profileImage.hidden = true;
      profileFallback.classList.add("is-visible");
    };

    profileImage.addEventListener("error", showProfileFallback, { once: true });
    if (profileImage.complete && profileImage.naturalWidth === 0) {
      showProfileFallback();
    }
  }

  // ==========================================
  // 2. SCROLL PROGRESS, HEADER, BACK TO TOP
  // ==========================================
  let lastNavMix = -1;
  let updateActiveNavByEdge = null;
  let scrollFramePending = false;

  function applyScrollState() {
    scrollFramePending = false;

    const scrollTop =
      window.scrollY || document.documentElement.scrollTop;

    const scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    const progress =
      scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    if (progressBar) {
      const progressFill = progressBar.querySelector("span");

      if (progressFill) {
        progressFill.style.width = `${progress}%`;
      } else {
        progressBar.style.width = `${progress}%`;
      }
    }

    if (header) {
      const navMix = Math.min(1, Math.max(0, scrollTop / 180));
      const roundedMix = Math.round(navMix * 1000) / 1000;

      if (roundedMix !== lastNavMix) {
        lastNavMix = roundedMix;
        header.style.setProperty("--nav-scroll", String(roundedMix));
      }

      header.classList.toggle("scrolled", scrollTop > 24);
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 400);
    }

    if (typeof updateActiveNavByEdge === "function") {
      updateActiveNavByEdge(scrollTop, scrollHeight);
    }
  }

  function handleScroll() {
    if (scrollFramePending) return;
    scrollFramePending = true;
    requestAnimationFrame(applyScrollState);
  }

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  applyScrollState();

  if (backToTop) {
    backToTop.addEventListener("click", (event) => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // ==========================================
  // 3. MOBILE NAVIGATION
  // ==========================================
  function closeMobileMenu() {
    if (navMenu) {
      navMenu.classList.remove("active");
    }

    if (menuToggle) {
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    document.body.classList.remove("menu-open");
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !navMenu.classList.contains("active");

      navMenu.classList.toggle("active", isOpen);
      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("menu-open", isOpen);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("active")) {
        closeMobileMenu();
        menuToggle.focus();
      }
    });
  }

  // ==========================================
  // 4. SMOOTH SCROLLING
  // ==========================================
  function scrollToSection(targetId) {
    if (!targetId || targetId === "#") return false;

    const target = document.getElementById(
      targetId.startsWith("#") ? targetId.slice(1) : targetId
    );

    if (!target) return false;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    closeMobileMenu();
    return true;
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (scrollToSection(targetId)) {
        event.preventDefault();
      }
    });
  });

  // ==========================================
  // 4B. PORTFOLIO CAROUSEL (SECTION 06)
  // ==========================================
  initPortfolioCarousel(scrollToSection);

  // ==========================================
  // 5. REVEAL ANIMATIONS
  // ==========================================
  const revealElements = document.querySelectorAll(
    ".reveal, .fade-in, .reveal-up"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // ==========================================
  // 6. EXPERIENCE ACCORDION
  // ==========================================
  const experienceItems = Array.from(
    document.querySelectorAll(".experience-item")
  );

  function getExperienceContent(item) {
    return item.querySelector(".experience-details");
  }

  function getExperienceButton(item) {
    return item.querySelector(".expand-button");
  }

  function closeExperience(item) {
    const content = getExperienceContent(item);
    const button = getExperienceButton(item);

    item.classList.remove("active");

    if (content) {
      content.style.display = "block";
      content.style.overflow = "hidden";
      content.style.maxHeight = "0px";
      content.style.opacity = "0";
      content.style.visibility = "hidden";
    }

    if (button) {
      button.setAttribute("aria-expanded", "false");
    }
  }

  function openExperience(item) {
    const content = getExperienceContent(item);
    const button = getExperienceButton(item);

    if (!content) return;

    item.classList.add("active");

    content.style.display = "block";
    content.style.overflow = "hidden";
    content.style.visibility = "visible";
    content.style.opacity = "1";

    if (button) {
      button.setAttribute("aria-expanded", "true");
    }

    // Reset height before measuring the content
    content.style.maxHeight = "none";

    const contentHeight = content.scrollHeight;

    content.style.maxHeight = "0px";

    // Force the browser to register the collapsed height
    void content.offsetHeight;

    content.style.maxHeight = `${contentHeight}px`;
  }

  // Initialize every experience item
  experienceItems.forEach((item) => {
    const button = getExperienceButton(item);
    const content = getExperienceContent(item);

    if (!button || !content) return;

    // Make sure the details element can be expanded
    content.style.display = "block";
    content.style.overflow = "hidden";
    content.style.transition =
      "max-height 0.35s ease, opacity 0.25s ease";

    if (item.classList.contains("active")) {
      content.style.maxHeight = "none";
      content.style.opacity = "1";
      content.style.visibility = "visible";
      button.setAttribute("aria-expanded", "true");
    } else {
      content.style.maxHeight = "0px";
      content.style.opacity = "0";
      content.style.visibility = "hidden";
      button.setAttribute("aria-expanded", "false");
    }

    const trigger = item.querySelector(".experience-top") || button;

    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (item.classList.contains("filtered-out")) return;

      const isOpen = item.classList.contains("active");

      // Close all other experience items
      experienceItems.forEach((otherItem) => {
        if (otherItem !== item) {
          closeExperience(otherItem);
        }
      });

      // Toggle the selected experience
      if (isOpen) {
        closeExperience(item);
      } else {
        openExperience(item);
      }
    });
  });

  // Recalculate expanded content heights after resizing
  window.addEventListener("resize", () => {
    experienceItems.forEach((item) => {
      if (!item.classList.contains("active")) return;

      const content = getExperienceContent(item);

      if (content) {
        content.style.maxHeight = "none";
        const contentHeight = content.scrollHeight;
        content.style.maxHeight = `${contentHeight}px`;
      }
    });
  });

  // ==========================================
  // 7. EXPERIENCE FILTERING
  // ==========================================
  const filterButtons = Array.from(
    document.querySelectorAll(".filter-button[data-filter]")
  );

  const resultCount = document.querySelector(
    ".result-count strong, .result-count"
  );

  function applyExperienceFilter(filter, revealMatched = false) {
    let visibleCount = 0;
    const seenExperiences = new Set();

    experienceItems.forEach((item) => {
      const isVisible =
        (item.getAttribute("data-visible") || "true").trim().toLowerCase() !== "false";

      const categories = (
        item.getAttribute("data-categories") || ""
      )
        .trim()
        .split(/\s+/)
        .filter(Boolean);

      const title = item.querySelector("h3");
      const role = item.querySelector("strong");
      const date = item.querySelector("time");

      const experienceKey = [
        categories.join(","),
        title?.textContent.trim().toLowerCase() || "",
        role?.textContent.trim().toLowerCase() || "",
        date?.textContent.trim().toLowerCase() || ""
      ].join("|");

      let shouldShow = false;

      if (!isVisible) {
        shouldShow = false;
      } else if (filter === "all") {
        shouldShow = !seenExperiences.has(experienceKey);

        if (shouldShow) {
          seenExperiences.add(experienceKey);
        }
      } else {
        shouldShow = categories.includes(filter);
      }

      if (shouldShow) {
        item.style.display = "";
        item.classList.remove("filtered-out");
        item.removeAttribute("aria-hidden");
        if (revealMatched || filter !== "all") {
          item.classList.add("visible");
        }

        const index = item.querySelector(".index");

        if (index) {
          index.textContent = String(visibleCount + 1).padStart(2, "0");
        }

        visibleCount++;
      } else {
        closeExperience(item);
        item.classList.add("filtered-out");
        item.setAttribute("aria-hidden", "true");
        item.style.display = "none";
      }
    });

    if (resultCount) {
      resultCount.textContent = String(visibleCount);
      const countWrapper = resultCount.closest(".result-count");
      if (countWrapper && countWrapper !== resultCount) {
        const labelNode = Array.from(countWrapper.childNodes).find(
          (node) => node.nodeType === Node.TEXT_NODE
        );
        if (labelNode) {
          labelNode.textContent = visibleCount === 1 ? " entry" : " entries";
        }
      }
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter") || "all";

      filterButtons.forEach((otherButton) => {
        const isActive = otherButton === button;

        otherButton.classList.toggle("active", isActive);
        otherButton.setAttribute(
          "aria-pressed",
          String(isActive)
        );
      });

      applyExperienceFilter(filter, true);
    });
  });

  // Apply the default filter on page load
  if (filterButtons.length > 0) {
    const activeButton =
      filterButtons.find((button) =>
        button.classList.contains("active")
      ) || filterButtons[0];

    const initialFilter =
      activeButton.getAttribute("data-filter") || "all";

    filterButtons.forEach((button) => {
      const isActive = button === activeButton;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    applyExperienceFilter(initialFilter);
  }
  // ==========================================
  // 8. NAVBAR SCROLL SPY & SLIDING INDICATOR
  // ==========================================
  const navLinks = Array.from(
    document.querySelectorAll(".nav-panel .nav-link")
  );
  const navCta = navMenu?.querySelector(".nav-cta");
  const navIndicator = navMenu?.querySelector(".nav-active-indicator");

  function syncNavIndicator(instant = false) {
    if (!navMenu || !navIndicator) return;

    const activeLink = navLinks.find((link) => link.classList.contains("active"));

    if (!activeLink) {
      navIndicator.classList.remove("is-ready");
      return;
    }

    if (instant) {
      navIndicator.classList.add("is-instant");
    }

    const x = activeLink.offsetLeft;
    const width = activeLink.offsetWidth;

    navMenu.style.setProperty("--nav-ind-x", `${x}px`);
    navMenu.style.setProperty("--nav-ind-w", `${width}px`);
    navIndicator.classList.toggle("is-ready", width > 0);

    if (instant) {
      void navIndicator.offsetWidth;
      navIndicator.classList.remove("is-instant");
    }
  }

  function setActiveNavLink(sectionId) {
    if (!sectionId) return;

    let changed = false;
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${sectionId}`;
      if (link.classList.contains("active") !== isActive) {
        changed = true;
      }
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (navCta) {
      const isContact = sectionId === "contact";
      if (navCta.classList.contains("active") !== isContact) {
        changed = true;
      }
      navCta.classList.toggle("active", isContact);
      if (isContact) {
        navCta.setAttribute("aria-current", "page");
      } else {
        navCta.removeAttribute("aria-current");
      }
    }

    if (changed) {
      syncNavIndicator(false);
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        setActiveNavLink(href.slice(1));
      }
    });
  });

  navCta?.addEventListener("click", () => {
    setActiveNavLink("contact");
  });

  const targetSections = [
    ...navLinks.map((link) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return null;
      return document.getElementById(href.slice(1));
    }),
    document.getElementById("contact")
  ].filter(Boolean);

  if (targetSections.length > 0) {
    const firstSectionId = targetSections[0].id;
    const lastSectionId = targetSections[targetSections.length - 1].id;

    updateActiveNavByEdge = (scrollTop, scrollHeight) => {
      if (scrollTop < 60) {
        setActiveNavLink(firstSectionId);
      } else if (scrollHeight > 0 && scrollTop >= scrollHeight - 24) {
        setActiveNavLink(lastSectionId);
      }
    };
  }

  if (
    targetSections.length > 0 &&
    "IntersectionObserver" in window
  ) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActiveNavLink(entry.target.id);
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0
      }
    );

    targetSections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  if (navMenu && "ResizeObserver" in window) {
    const navResizeObserver = new ResizeObserver(() => {
      syncNavIndicator(true);
    });
    navResizeObserver.observe(navMenu);
  } else {
    window.addEventListener("resize", () => syncNavIndicator(true));
  }

  requestAnimationFrame(() => syncNavIndicator(true));
  document.fonts?.ready?.then(() => syncNavIndicator(true));

  // ==========================================
  // 9. CURRENT YEAR
  // ==========================================
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  // ==========================================
  // 10. RESPONSIVE INTERACTION LAYER & HERO 3D FLIP
  // ==========================================
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const portraitStage = document.querySelector(".portrait-stage");
  const portraitFlip = document.querySelector("[data-portrait-flip]");
  const portraitRotor = document.querySelector("[data-portrait-rotor]");

  if (portraitFlip && portraitRotor) {
    const frontFace = portraitFlip.querySelector(".portrait-face-front");
    const backFace = portraitFlip.querySelector(".portrait-face-back");
    const backImg = portraitFlip.querySelector(".portrait-image-back");

    // Pre-decode back-side portrait early so crossing 90deg never drops a frame.
    if (backImg && typeof backImg.decode === "function") {
      backImg.decode().catch(() => {});
    }

    // Strict completion rule:
    // Flipping away from the main hero (0deg -> ±180deg) ONLY commits if the user
    // drags nearly the entire flip (>= 154deg / ~85%+). Halfway (90deg) or incomplete
    // drags (e.g. 120-145deg) always spring smoothly back to the main hero photo.
    const COMPLETE_FLIP_TO_BACK_DEG = 154;
    const RETURN_TO_MAIN_DEG = 72;

    let isBackActive = false;
    let baseAngle = 0;
    let currentAngle = 0;
    let targetAngle = 0;
    let angleVelocity = 0;

    let currentTiltX = 0;
    let currentTiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    let activePointerId = null;
    let dragAxis = null; // null | "x" | "y"
    let startX = 0;
    let startY = 0;
    let dragStartAngle = 0;

    let flipRafId = null;
    let lastFrameTime = 0;

    const syncFaceAccessibility = () => {
      frontFace?.setAttribute("aria-hidden", String(isBackActive));
      backFace?.setAttribute("aria-hidden", String(!isBackActive));
    };

    const renderRotorTransform = () => {
      const rad = (currentAngle * Math.PI) / 180;
      const liftZ = -20 * Math.pow(Math.sin(rad), 2);
      const totalY = currentAngle + currentTiltX;

      portraitRotor.style.transform =
        `translate3d(0, 0, ${liftZ.toFixed(2)}px) ` +
        `rotateX(${currentTiltY.toFixed(3)}deg) ` +
        `rotateY(${totalY.toFixed(3)}deg)`;
    };

    const stepFlipPhysics = (now) => {
      const rawDt = lastFrameTime ? (now - lastFrameTime) / 1000 : 1 / 60;
      const dt = Math.min(0.032, Math.max(0.001, rawDt));
      lastFrameTime = now;

      const isActivelyDragging = activePointerId !== null && dragAxis === "x";

      if (isActivelyDragging) {
        // High-response sub-pixel tracking while dragging under cursor/finger
        const follow = 1 - Math.exp(-38 * dt);
        const prevAngle = currentAngle;
        currentAngle += (targetAngle - currentAngle) * follow;
        const instantVelocity = (currentAngle - prevAngle) / dt;
        angleVelocity = angleVelocity * 0.45 + instantVelocity * 0.55;
      } else {
        // Critically-damped spring (zeta ~ 0.96): silky return/settle with zero bounce or jitter
        const omega = 13.8;
        const zeta = 0.96;
        const displacement = targetAngle - currentAngle;
        const accel = omega * omega * displacement - 2 * zeta * omega * angleVelocity;
        angleVelocity += accel * dt;
        currentAngle += angleVelocity * dt;
      }

      const tiltFollow = 1 - Math.exp(-16 * dt);
      currentTiltX += (targetTiltX - currentTiltX) * tiltFollow;
      currentTiltY += (targetTiltY - currentTiltY) * tiltFollow;

      const angleDiff = Math.abs(targetAngle - currentAngle);
      const tiltDiff =
        Math.abs(targetTiltX - currentTiltX) + Math.abs(targetTiltY - currentTiltY);
      const isFlipInMotion =
        isActivelyDragging || angleDiff > 0.35 || Math.abs(angleVelocity) > 0.8;

      portraitFlip.classList.toggle("is-flipping", isFlipInMotion);

      if (
        !isActivelyDragging &&
        angleDiff < 0.02 &&
        Math.abs(angleVelocity) < 0.04 &&
        tiltDiff < 0.02
      ) {
        currentAngle = targetAngle;
        angleVelocity = 0;
        currentTiltX = targetTiltX;
        currentTiltY = targetTiltY;

        // Invisibly normalize completed 360deg revolutions back to [-180, 0, 180] when at rest
        if (!isBackActive && baseAngle !== 0) {
          baseAngle = 0;
          currentAngle = 0;
          targetAngle = 0;
        } else if (isBackActive && Math.abs(baseAngle) > 180) {
          const normalizedBack = baseAngle > 0 ? 180 : -180;
          baseAngle = normalizedBack;
          currentAngle = normalizedBack;
          targetAngle = normalizedBack;
        }

        portraitFlip.classList.remove("is-flipping");
        renderRotorTransform();
        flipRafId = null;
        lastFrameTime = 0;
        return;
      }

      renderRotorTransform();
      flipRafId = requestAnimationFrame(stepFlipPhysics);
    };

    const ensureFlipLoop = () => {
      if (flipRafId === null) {
        lastFrameTime = 0;
        flipRafId = requestAnimationFrame(stepFlipPhysics);
      }
    };

    const settleFlipGesture = () => {
      const turnedFromBase = targetAngle - baseAngle;
      const absTurn = Math.abs(turnedFromBase);

      if (!isBackActive) {
        // Currently on Main Hero: MUST return to Main Hero unless nearly 100% completed
        if (absTurn >= COMPLETE_FLIP_TO_BACK_DEG) {
          const dir = turnedFromBase >= 0 ? 1 : -1;
          isBackActive = true;
          baseAngle += dir * 180;
          targetAngle = baseAngle;
        } else {
          targetAngle = baseAngle;
        }
      } else {
        // Currently on Back Photo: return smoothly to Main Hero when swiped back
        if (absTurn >= RETURN_TO_MAIN_DEG) {
          const dir = turnedFromBase >= 0 ? 1 : -1;
          isBackActive = false;
          baseAngle += dir * 180;
          targetAngle = baseAngle;
        } else {
          targetAngle = baseAngle;
        }
      }

      // Condition release velocity so critically-damped spring never overshoots 0deg / ±180deg
      const remaining = targetAngle - currentAngle;
      if (remaining * angleVelocity > 0) {
        const maxNoOvershootVel = 13.8 * Math.abs(remaining);
        angleVelocity =
          Math.sign(angleVelocity) * Math.min(Math.abs(angleVelocity), maxNoOvershootVel);
      } else if (remaining * angleVelocity < 0) {
        angleVelocity =
          Math.sign(angleVelocity) * Math.min(140, Math.abs(angleVelocity) * 0.22);
      }

      syncFaceAccessibility();
      ensureFlipLoop();
    };

    const endPointerDrag = (event) => {
      if (activePointerId === null) return;
      if (event && event.pointerId !== undefined && event.pointerId !== activePointerId) {
        return;
      }

      const pointerToRelease = activePointerId;
      const wasHorizontalDrag = dragAxis === "x";

      activePointerId = null;
      dragAxis = null;
      portraitFlip.classList.remove("is-dragging");

      try {
        if (portraitFlip.hasPointerCapture(pointerToRelease)) {
          portraitFlip.releasePointerCapture(pointerToRelease);
        }
      } catch {
        // Ignore if pointer capture was already released by the browser
      }

      if (wasHorizontalDrag) {
        settleFlipGesture();
      } else {
        targetAngle = baseAngle;
        ensureFlipLoop();
      }
    };

    portraitFlip.addEventListener("dragstart", (event) => {
      event.preventDefault();
    });

    portraitFlip.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (activePointerId !== null) return;

      activePointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      dragStartAngle = currentAngle;
      targetTiltX = 0;
      targetTiltY = 0;

      if (event.pointerType === "mouse") {
        dragAxis = "x";
        portraitFlip.classList.add("is-dragging");
        try {
          portraitFlip.setPointerCapture(event.pointerId);
        } catch {
          // Safe fallback if synthetic event
        }
      } else {
        // Wait for directional movement on touch/pen so vertical page scroll stays native
        dragAxis = null;
      }

      ensureFlipLoop();
    });

    portraitFlip.addEventListener("pointermove", (event) => {
      if (event.pointerId !== activePointerId) return;

      const dx = event.clientX - startX;
      const dy = event.clientY - startY;

      if (dragAxis === null) {
        if (Math.hypot(dx, dy) < 6) return;

        if (Math.abs(dx) > Math.abs(dy) * 1.1) {
          dragAxis = "x";
          startX = event.clientX;
          dragStartAngle = currentAngle;
          portraitFlip.classList.add("is-dragging");
          try {
            portraitFlip.setPointerCapture(event.pointerId);
          } catch {
            // Safe fallback
          }
        } else {
          dragAxis = "y";
          activePointerId = null;
          portraitFlip.classList.remove("is-dragging");
          targetAngle = baseAngle;
          ensureFlipLoop();
          return;
        }
      }

      if (dragAxis !== "x") return;

      const moveX = event.clientX - startX;
      const cardWidth = Math.max(220, portraitFlip.clientWidth || 340);
      const fullFlipDistance = Math.max(175, cardWidth * 0.68);
      const rawAngle = dragStartAngle + (moveX / fullFlipDistance) * 180;

      // Clamp within one 180deg flip from baseAngle with a soft 10deg tactile cushion
      const turnFromBase = rawAngle - baseAngle;
      const maxTurn = 180;
      let clampedTurn = turnFromBase;

      if (Math.abs(turnFromBase) > maxTurn) {
        const overflow = Math.abs(turnFromBase) - maxTurn;
        clampedTurn =
          Math.sign(turnFromBase) * (maxTurn + Math.min(10, overflow * 0.12));
      }

      targetAngle = baseAngle + clampedTurn;
      ensureFlipLoop();
    });

    // Lock horizontal touch slide on mobile Safari/Chrome once horizontal intent is confirmed
    portraitFlip.addEventListener(
      "touchmove",
      (event) => {
        if (dragAxis === "x" && event.cancelable) {
          event.preventDefault();
        }
      },
      { passive: false }
    );

    portraitFlip.addEventListener("pointerup", endPointerDrag);
    portraitFlip.addEventListener("pointercancel", endPointerDrag);
    portraitFlip.addEventListener("lostpointercapture", endPointerDrag);
    window.addEventListener("blur", () => endPointerDrag());

    if (!reduceMotion.matches && finePointer.matches) {
      portraitStage?.addEventListener("pointermove", (event) => {
        if (activePointerId !== null) return;

        const bounds = portraitStage.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        targetTiltX = x * 5.5;
        targetTiltY = y * -5.5;
        ensureFlipLoop();
      });

      portraitStage?.addEventListener("pointerleave", () => {
        targetTiltX = 0;
        targetTiltY = 0;
        ensureFlipLoop();
      });
    }
  }

  if (!reduceMotion.matches && finePointer.matches) {
    let pointerFrame;

    window.addEventListener("pointermove", (event) => {
      if (pointerFrame) return;

      pointerFrame = requestAnimationFrame(() => {
        document.body.style.setProperty("--pointer-x", `${event.clientX}px`);
        document.body.style.setProperty("--pointer-y", `${event.clientY}px`);
        pointerFrame = null;
      });
    }, { passive: true });

    document.querySelectorAll(
      ".experience-item, .education-item, .skill-row, .mindset-panel, .achievement-grid, .contact-details > div"
    ).forEach((item) => {
      item.addEventListener("pointermove", (event) => {
        const bounds = item.getBoundingClientRect();
        item.style.setProperty("--local-x", `${event.clientX - bounds.left}px`);
        item.style.setProperty("--local-y", `${event.clientY - bounds.top}px`);
      });
    });
  }

  if (!finePointer.matches) {
    document.querySelectorAll(".education-item, .skill-row, .mindset-panel").forEach((item) => {
      item.addEventListener("click", () => {
        item.classList.toggle("is-active");
      });
    });
  }

  // Keep the visual section rail synchronized with the page position.
  const railLinks = Array.from(document.querySelectorAll(".tech-rail a"));
  const railSections = railLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && railSections.length) {
    const railObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        railLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      });
    }, {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    });

    railSections.forEach((section) => railObserver.observe(section));
  }
});
