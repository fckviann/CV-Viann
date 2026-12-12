import { PORTFOLIO_PROJECTS } from "./portfolio-data.js";

function resolveImageSrc(imagePath = "") {
  const trimmed = String(imagePath || "").trim();
  if (!trimmed) return "";

  return trimmed.startsWith("/") || trimmed.startsWith("http")
    ? trimmed
    : `/${trimmed}`;
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const githubIcon = `
  <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.02c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.71 5.38-5.29 5.67.42.36.79 1.07.79 2.15v3.05c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/>
  </svg>`;

function coverMarkup(kind, title = "", indexLabel = "01") {
  if (kind === "ilibrary") {
    return `<div class="cover-fallback cover-ilibrary"><div class="cover-topbar"><span class="cover-dots"><span></span><span></span><span></span></span><span class="cover-bar-label">ilibrary.blitar.go.id</span></div><div class="cover-canvas"><div class="cover-il-card"><span class="cover-micro">KARTU ANGGOTA DIGITAL</span><strong>iLibrary Blitar</strong><small>ID · BLT-2026-084</small><div class="cover-il-meter"><span></span><span></span></div></div><div class="cover-il-pills"><span class="active">01 Registrasi</span><span>02 Verifikasi</span><span>03 Aktif</span></div></div></div>`;
  }

  if (kind === "converter") {
    return `<div class="cover-fallback cover-converter"><div class="cover-topbar"><span class="cover-dots"><span></span><span></span><span></span></span><span class="cover-bar-label">file_converter.py</span></div><div class="cover-canvas"><div class="cover-conv-box"><div class="cover-conv-tags"><span>DOCX</span><span>PNG</span><span>MP4</span></div><span class="cover-conv-arrow">↓</span><div class="cover-conv-result"><strong>PDF · WEBP · MP3</strong><small>Convert · Compress · Extract Audio</small></div></div><div class="cover-progress"><div class="cover-progress-track"><span></span></div><small>Size -68% · Completed</small></div></div></div>`;
  }

  if (kind === "brokz") {
    return `<div class="cover-fallback cover-brokz"><div class="cover-topbar dark"><span class="cover-dots"><span></span><span></span><span></span></span><span class="cover-bar-label">brokz_analyzer.py</span></div><div class="cover-canvas"><div class="cover-brokz-head"><span>broker_summary.png</span><b>ACCUMULATION</b></div><div class="cover-brokz-bars"><div class="cover-brokz-row"><code>AK</code><div><span style="width:84%"></span></div><em>+42.8B</em></div><div class="cover-brokz-row"><code>BK</code><div><span style="width:62%"></span></div><em>+18.4B</em></div><div class="cover-brokz-row sell"><code>YP</code><div><span style="width:38%"></span></div><em>-11.2B</em></div></div></div></div>`;
  }

  if (kind === "joyboy") {
    return `<div class="cover-fallback cover-joyboy"><div class="cover-topbar dark"><span class="cover-dots"><span></span><span></span><span></span></span><span class="cover-bar-label">joyboy · client build</span></div><div class="cover-canvas"><span class="cover-live-pill"><i class="cover-live-dot"></i>IN DEVELOPMENT</span><strong class="cover-joyboy-title">JOYBOY</strong><div class="cover-wire-blocks"><span></span><span></span><span></span></div><small>Fullstack Fast Food Platform</small></div></div>`;
  }

  return `<div class="cover-fallback cover-default"><div class="cover-canvas"><span class="cover-micro">${escapeHtml(indexLabel)} / PROJECT</span><strong class="cover-default-title">${escapeHtml(title)}</strong></div></div>`;
}

function slideMarkup(slide, index) {
  if (slide.type === "connect") {
    return `<article class="portfolio-slide slide-special slide-connect" aria-label="Connect">
      <span class="slide-corner slide-corner-tl" aria-hidden="true"></span><span class="slide-corner slide-corner-br" aria-hidden="true"></span>
      <div class="slide-special-inner"><p class="slide-eyebrow">00 / Let's Connect</p><div class="slide-special-copy"><h3>Looking for something else?</h3><p>Let's connect and talk about it.</p></div><a class="button button-cyan slide-connect-cta" href="#contact"><span>Get in Touch</span><span>↗</span></a></div>
    </article>`;
  }

  if (slide.type === "soon") {
    return `<article class="portfolio-slide slide-special slide-coming-soon" aria-label="Coming soon">
      <span class="slide-corner slide-corner-tl" aria-hidden="true"></span><span class="slide-corner slide-corner-br" aria-hidden="true"></span>
      <div class="slide-special-inner"><p class="slide-eyebrow">More Projects</p><div class="slide-special-copy"><h3>Coming Soon<span>.</span></h3><p>More web platforms and Python tools are currently being crafted.</p></div><div class="slide-soon-footer"><span class="slide-soon-signal"><i aria-hidden="true"></i>Pipeline Active</span></div></div>
    </article>`;
  }

  const indexLabel = String(index).padStart(2, "0");
  const resolvedSrc = resolveImageSrc(slide.image);
  const coverContent = resolvedSrc
    ? `<img class="slide-cover-image" src="${escapeHtml(resolvedSrc)}" alt="${escapeHtml(slide.title)} cover preview" loading="lazy" />`
    : coverMarkup(slide.coverTheme, slide.title, indexLabel);

  const categoryBadge = slide.category
    ? `<span class="slide-category">${escapeHtml(slide.category)}</span>`
    : "";

  const footerAction = slide.githubUrl
    ? `<a class="slide-github-link" href="${escapeHtml(slide.githubUrl)}" target="_blank" rel="noreferrer">${githubIcon}<span>View on GitHub</span><span class="slide-github-arrow" aria-hidden="true">↗</span></a>`
    : `<span class="slide-status-note"><i class="cover-live-dot" aria-hidden="true"></i>${escapeHtml(slide.repoStatus || "Repository Coming Soon")}</span>`;

  return `<article class="portfolio-slide slide-project" data-project-index="${indexLabel}" data-cover-theme="${escapeHtml(slide.coverTheme || "default")}" data-project-title="${escapeHtml(slide.title)}" aria-label="${escapeHtml(slide.title)}">
    <div class="slide-cover">${categoryBadge}<span class="slide-index-badge">${indexLabel}</span>${coverContent}</div>
    <div class="slide-body"><h3>${escapeHtml(slide.title)}</h3><p class="slide-desc">${escapeHtml(slide.description)}</p><div class="slide-footer">${footerAction}</div></div>
  </article>`;
}

export function initPortfolioCarousel(scrollToSection) {
  const root = document.querySelector("[data-portfolio-carousel]");
  if (!root) return;

  const track = root.querySelector("[data-carousel-track]");
  const viewport = root.querySelector("[data-carousel-viewport]");
  const indicators = root.querySelector("[data-carousel-indicators]");
  const status = root.querySelector("[data-carousel-status]");
  const previousButtons = root.querySelectorAll("[data-carousel-prev]");
  const nextButtons = root.querySelectorAll("[data-carousel-next]");
  if (!track || !viewport || !indicators) return;

  const allSlides = [
    { type: "connect" },
    ...PORTFOLIO_PROJECTS,
    { type: "soon" },
  ];

  track.innerHTML = allSlides.map(slideMarkup).join("");
  indicators.innerHTML = allSlides.map(() => `<span class="carousel-dot"></span>`).join("");

  // Fallback to built-in cover if a configured image fails to load
  track.querySelectorAll(".slide-cover-image").forEach((img) => {
    img.addEventListener("error", () => {
      const card = img.closest(".slide-project");
      const cover = img.closest(".slide-cover");
      if (!card || !cover) return;
      img.remove();
      cover.insertAdjacentHTML(
        "beforeend",
        coverMarkup(
          card.dataset.coverTheme,
          card.dataset.projectTitle,
          card.dataset.projectIndex
        )
      );
    });
  });

  const slides = Array.from(track.children);
  const dots = Array.from(indicators.children);
  let activeIndex = PORTFOLIO_PROJECTS.length > 0 ? 1 : 0;
  let touchStartX = 0;

  const update = (instant = false) => {
    const activeSlide = slides[activeIndex];
    if (!activeSlide) return;

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === activeIndex);
      slide.classList.toggle("is-prev", index === activeIndex - 1);
      slide.classList.toggle("is-next", index === activeIndex + 1);
      slide.setAttribute("aria-hidden", String(index !== activeIndex));
    });
    dots.forEach((dot, index) => dot.classList.toggle("is-active", index === activeIndex));

    const viewportWidth = viewport.clientWidth;
    const slideCenter = activeSlide.offsetLeft + activeSlide.clientWidth / 2;
    track.classList.toggle("is-instant", instant);
    track.style.transform = `translate3d(${viewportWidth / 2 - slideCenter}px, 0, 0)`;
    if (instant) requestAnimationFrame(() => track.classList.remove("is-instant"));

    previousButtons.forEach((button) => { button.disabled = activeIndex === 0; });
    nextButtons.forEach((button) => { button.disabled = activeIndex === slides.length - 1; });
    if (status) status.textContent = `Slide ${activeIndex + 1} of ${slides.length}`;
  };

  const goTo = (index) => {
    activeIndex = Math.max(0, Math.min(index, slides.length - 1));
    update();
  };

  previousButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      goTo(activeIndex - 1);
    });
  });

  nextButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      goTo(activeIndex + 1);
    });
  });

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") goTo(activeIndex - 1);
    if (event.key === "ArrowRight") goTo(activeIndex + 1);
  });
  root.tabIndex = 0;

  viewport.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  viewport.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 44) goTo(activeIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });

  track.addEventListener("click", (event) => {
    const contactLink = event.target.closest('a[href="#contact"]');
    if (contactLink && scrollToSection) {
      event.preventDefault();
      scrollToSection("#contact");
    }
  });

  let resizeFrame;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => update(true));
  });

  update(true);
}
