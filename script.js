// ---------- Data ----------
const tiktokPortfolio = window.tiktokPortfolio || {
  videos: {},
};

function getTikTokVideoId(videoUrl) {
  const match = String(videoUrl || "").match(/\/video\/(\d+)/);
  return match ? match[1] : "";
}

const portfolioData = Object.entries(tiktokPortfolio.videos).map(
  ([videoKey, video]) => ({
    videoKey,
    ...video,
    tikTokId: getTikTokVideoId(video.tikTokUrl),
  }),
);
const tiktokMetadataCache = new Map();

function getTikTokVideoUrl(video) {
  return video.tikTokUrl || "";
}

function getTikTokMetadata(video) {
  const videoUrl = getTikTokVideoUrl(video);
  if (!videoUrl) return Promise.resolve(null);
  if (tiktokMetadataCache.has(videoUrl)) {
    return tiktokMetadataCache.get(videoUrl);
  }

  const request = fetch(
    `https://www.tiktok.com/oembed?url=${encodeURIComponent(videoUrl)}`,
  )
    .then((response) => {
      if (!response.ok) throw new Error(`TikTok oEmbed: ${response.status}`);
      return response.json();
    })
    .then((metadata) => (metadata.thumbnail_url ? metadata : null))
    .catch((error) => {
      console.warn("TikTok preview could not be loaded.", error);
      return null;
    });

  tiktokMetadataCache.set(videoUrl, request);
  return request;
}

const servicesData = [
  {
    t: "Promotional Videos",
    d: "Cinematic brand films built to convert viewers into customers.",
    icon: "M23 7l-7 5 7 5V7z M1 5h15v14H1z",
  },
  {
    t: "Drone Cinematography",
    d: "Aerial footage that reveals scale, setting, and atmosphere.",
    icon: "M12 2l3 5-3 5-3-5 3-5z M2 12l5 3 5-3-5-3-5 3z M22 12l-5 3-5-3 5-3 5 3z M12 22l-3-5 3-5 3 5-3 5z",
  },
  {
    t: "Resort Marketing",
    d: "Full campaigns that fill rooms — video, reels, and drone stills.",
    icon: "M3 21h18 M5 21V10l7-6 7 6v11 M9 21v-6h6v6",
  },
  {
    t: "DIY Prenup Films",
    d: "Personal, unscripted love stories captured on location.",
    icon: "M12 21s-8-4.5-8-11a4.5 4.5 0 018-2.7A4.5 4.5 0 0120 10c0 6.5-8 11-8 11z",
  },
  {
    t: "Real Estate Videos",
    d: "Walkthroughs and drone reveals that sell properties faster.",
    icon: "M3 10.5L12 3l9 7.5V21H3z",
  },
  {
    t: "Professional Video Editing",
    d: "Rhythmic, story-first edits with sound design that lands.",
    icon: "M4 5h16v14H4z M4 10h16 M9 14h6",
  },
  {
    t: "Color Grading",
    d: "Signature cinematic tone, consistent across every deliverable.",
    icon: "M12 3v18 M3 12h18 M12 3a9 9 0 010 18",
  },
  {
    t: "AI Voice-over",
    d: "Natural, on-brand narration in multiple languages and tones.",
    icon: "M12 1a4 4 0 00-4 4v6a4 4 0 008 0V5a4 4 0 00-4-4z M5 10a7 7 0 0014 0 M12 19v3",
  },
  {
    t: "Script Writing",
    d: "Story structure and copy that gives every shot a purpose.",
    icon: "M4 20h16 M6 16l10-10 3 3-10 10H6v-3z",
  },
];

const equipData = [
  {
    t: "DJI Air 3 Drone",
    s: "Dual-camera aerial system",
    icon: "M12 2l3 5-3 5-3-5 3-5z M2 12l5 3 5-3-5-3-5 3z M22 12l-5 3-5-3 5-3 5 3z M12 22l-3-5 3-5 3 5-3 5z",
  },
  {
    t: "Sony a7S III",
    s: "Full-frame cinema camera",
    icon: "M4 8h3l2-3h6l2 3h3v11H4z M12 12a3 3 0 100 6 3 3 0 000-6z",
  },
  {
    t: "24–70mm f/2.8 Lens",
    s: "Versatile cinematic glass",
    icon: "M12 3a9 9 0 100 18 9 9 0 000-18z M12 7a5 5 0 100 10 5 5 0 000-10z",
  },
  {
    t: "Rode Wireless Mic",
    s: "Broadcast-clean audio",
    icon: "M12 1a4 4 0 00-4 4v6a4 4 0 008 0V5a4 4 0 00-4-4z M5 10a7 7 0 0014 0 M12 19v3",
  },
  {
    t: "DJI RS3 Gimbal",
    s: "Buttery-smooth stabilization",
    icon: "M12 2v4 M12 18v4 M4.9 4.9l2.8 2.8 M16.3 16.3l2.8 2.8 M2 12h4 M18 12h4 M4.9 19.1l2.8-2.8 M16.3 7.7l2.8-2.8",
  },
  {
    t: "Aputure 300D",
    s: "Daylight-balanced LED lighting",
    icon: "M9 18h6 M10 22h4 M12 2a7 7 0 00-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0012 2z",
  },
  {
    t: "DaVinci Resolve",
    s: "Editing &amp; color grading suite",
    icon: "M4 5h16v14H4z M4 10h16 M9 14h6",
  },
  {
    t: "Field Monitor + ND Kit",
    s: "On-set exposure &amp; framing",
    icon: "M3 4h18v13H3z M8 21h8 M12 17v4",
  },
];

// ---------- Portfolio render ----------
const grid = document.getElementById("portfolioGrid");
function renderPortfolio(filter) {
  if (!grid) return;
  grid.innerHTML = "";
  const items = portfolioData.filter(
    (p) => filter === "all" || p.cat === filter,
  );
  items.forEach((p, i) => {
    const card = document.createElement("button");
    const titleText = p.title.replaceAll("&amp;", "&");
    card.type = "button";
    card.className = "film-card reveal scale aspect-[4/5] cursor-pointer";
    card.style.setProperty("--i", i);
    card.dataset.video = p.videoKey;
    card.setAttribute("aria-label", `Watch ${titleText}`);
    card.innerHTML = `
      <div class="cat-glow" style="background:linear-gradient(155deg, ${p.from}, ${p.to} 75%)"></div>
      <img class="film-thumbnail" alt="" loading="lazy" referrerpolicy="no-referrer">
      <div class="thumbnail-fallback" aria-hidden="true">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M3 7h11v10H3zM14 10l7-3v10l-7-3z"/>
        </svg>
        <span>TikTok video preview</span>
      </div>
      <div class="grain-tex"></div>
      <div class="frame"></div>
      <div class="content h-full flex flex-col justify-between p-6">
        <span class="text-[10px] tracking-[0.25em] uppercase self-start px-3 py-1 rounded-full" style="border:1px solid rgba(212,175,55,0.5); color:var(--gold-light)">${p.label}</span>
        <div class="flex items-end justify-between">
          <div>
            <h3 class="font-display text-2xl text-white leading-none">${p.title}</h3>
          </div>
          <div class="play-badge shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#F8F5EE"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      </div>`;
    card.addEventListener("click", () => openModal(p, card));
    grid.appendChild(card);

    const thumbnail = card.querySelector(".film-thumbnail");
    getTikTokMetadata(p).then((metadata) => {
      if (!metadata || !thumbnail || !card.isConnected) return;
      thumbnail.addEventListener(
        "load",
        () => card.classList.add("has-thumbnail"),
        { once: true },
      );
      thumbnail.addEventListener(
        "error",
        () => card.classList.add("thumbnail-unavailable"),
        { once: true },
      );
      thumbnail.src = metadata.thumbnail_url;
    });
  });
  observeReveals();
}
renderPortfolio("all");

const filterBar = document.getElementById("filterBar");
if (filterBar) {
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPortfolio(btn.dataset.filter);
  });
}

// ---------- Modal ----------
const modal = document.getElementById("videoModal");
let lastModalTrigger = null;

function openModal(p, trigger) {
  const tiktokContainer = document.getElementById("tiktokContainer");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  if (!modal || !tiktokContainer || !modalCategory || !modalTitle || !modalDesc)
    return;

  const titleText = p.title.replaceAll("&amp;", "&");
  const playerShell = document.createElement("div");
  const loadingMessage = document.createElement("div");
  const player = document.createElement("iframe");
  const externalLink = document.createElement("a");

  playerShell.className = "tiktok-player-shell";
  loadingMessage.className = "tiktok-player-loading";
  loadingMessage.innerHTML = '<span class="tiktok-spinner"></span><span>Loading video…</span>';

  player.className = "tiktok-player";
  player.src = `https://www.tiktok.com/player/v1/${p.tikTokId}?autoplay=0&controls=1&music_info=1&description=1&rel=0`;
  player.title = `TikTok video: ${titleText}`;
  player.allow = "encrypted-media; fullscreen; picture-in-picture";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.setAttribute("allowfullscreen", "");
  player.addEventListener("load", () => playerShell.classList.add("is-loaded"));

  externalLink.className = "tiktok-external-link";
  externalLink.href = getTikTokVideoUrl(p);
  externalLink.target = "_blank";
  externalLink.rel = "noopener noreferrer";
  externalLink.textContent = "Watch on TikTok ↗";

  playerShell.append(loadingMessage, player);
  tiktokContainer.replaceChildren(playerShell, externalLink);
  modalCategory.textContent = p.label;
  modalTitle.textContent = titleText;
  modalDesc.textContent = p.desc;
  lastModalTrigger = trigger || document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.getElementById("closeModal")?.focus();
}

function closeVideoModal() {
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  document.getElementById("tiktokContainer")?.replaceChildren();
  if (lastModalTrigger instanceof HTMLElement) lastModalTrigger.focus();
}

const closeModal = document.getElementById("closeModal");
if (closeModal && modal) {
  closeModal.addEventListener("click", closeVideoModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeVideoModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeVideoModal();
  });
}

// ---------- Services render ----------
const servicesGrid = document.getElementById("servicesGrid");
if (servicesGrid) {
  servicesData.forEach((s, i) => {
    const el = document.createElement("div");
    el.className = "service-card reveal rounded-sm p-8";
    el.style.setProperty("--i", i);
    el.innerHTML = `
      <div class="icon-wrap mb-6">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F8F5EE" stroke-width="1.6"><path d="${s.icon}"/></svg>
      </div>
      <h3 class="font-display text-2xl mb-2" style="color:var(--forest)">${s.t}</h3>
      <p class="text-sm font-light mb-6" style="color:rgba(27,27,27,0.6)">${s.d}</p>
      <a href="#contact" class="text-xs tracking-[0.15em] uppercase gold-underline" style="color:var(--gold-dim)">Learn More →</a>`;
    servicesGrid.appendChild(el);
  });
}

// ---------- Equipment render ----------
const equipGrid = document.getElementById("equipGrid");
if (equipGrid) {
  equipData.forEach((e, i) => {
    const el = document.createElement("div");
    el.className = "equip-card reveal rounded-sm p-7";
    el.style.setProperty("--i", i);
    el.innerHTML = `
      <div class="icon-wrap mb-5" style="background:var(--ivory-dim)">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F3D36" stroke-width="1.5"><path d="${e.icon}"/></svg>
      </div>
      <h4 class="font-display text-xl mb-1" style="color:var(--forest)">${e.t}</h4>
      <p class="text-xs font-light" style="color:rgba(27,27,27,0.55)">${e.s}</p>`;
    equipGrid.appendChild(el);
  });
}

// ---------- Nav scroll & active tracker ----------
const nav = document.getElementById("navbar");
if (nav) {
  window.addEventListener("scroll", () => {
    nav.classList.toggle("solid", window.scrollY > 60);
  });
}

// Track active section in navbar
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a[href^='#']");

if (sections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.id;
          navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            if (href === `#${currentId}`) {
              link.classList.add("active");
            } else {
              link.classList.remove("active");
            }
          });
        }
      });
    },
    { threshold: 0.3 },
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () =>
    mobileMenu.classList.toggle("hidden"),
  );
  mobileMenu
    .querySelectorAll("a")
    .forEach((a) =>
      a.addEventListener("click", () => mobileMenu.classList.add("hidden")),
    );
}

// ---------- Reveal on scroll ----------
function observeReveals() {
  const els = document.querySelectorAll(".reveal:not(.in)");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  els.forEach((el) => io.observe(el));
}
observeReveals();

// ---------- Hero particles ----------
const particleWrap = document.getElementById("particles");
for (let i = 0; i < 26; i++) {
  const p = document.createElement("div");
  const size = Math.random() * 3 + 1;
  p.className = "hero-particle";
  p.style.width = size + "px";
  p.style.height = size + "px";
  p.style.left = Math.random() * 100 + "%";
  p.style.top = Math.random() * 100 + "%";
  p.style.opacity = (Math.random() * 0.5 + 0.2).toFixed(2);
  p.style.animation = `floatY ${8 + Math.random() * 10}s ease-in-out infinite`;
  p.style.animationDelay = Math.random() * 5 + "s";
  particleWrap.appendChild(p);
}
const styleTag = document.createElement("style");
styleTag.textContent = `@keyframes floatY{0%,100%{transform:translateY(0);}50%{transform:translateY(-24px);}}`;
document.head.appendChild(styleTag);

// ---------- Quote calculator ----------
let quoteState = {
  biz: 0,
  hours: 0,
  drone: 0,
  voice: 0,
  reel: 0,
  rush: 0,
  raw: 0,
};
const BASE_PRICE = 7500;

function updateQuote() {
  const quotePrice = document.getElementById("quotePrice");
  if (!quotePrice) return;
  const total =
    BASE_PRICE +
    quoteState.biz +
    quoteState.hours +
    quoteState.drone +
    quoteState.voice +
    quoteState.reel +
    quoteState.rush +
    quoteState.raw;
  quotePrice.textContent = "₱" + Math.max(total, 3000).toLocaleString();
}

const bizType = document.getElementById("bizType");
if (bizType) {
  bizType.addEventListener("click", (e) => {
    const chip = e.target.closest(".calc-chip");
    if (!chip) return;
    document
      .querySelectorAll("#bizType .calc-chip")
      .forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    quoteState.biz = Number(chip.dataset.price);
    updateQuote();
  });
}
const hours = document.getElementById("hours");
if (hours) {
  hours.addEventListener("click", (e) => {
    const chip = e.target.closest(".calc-chip");
    if (!chip) return;
    document
      .querySelectorAll("#hours .calc-chip")
      .forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    quoteState.hours = Number(chip.dataset.price);
    updateQuote();
  });
}

function bindToggle(id, key) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("click", () => {
    el.classList.toggle("on");
    quoteState[key] = el.classList.contains("on")
      ? Number(el.dataset.price)
      : 0;
    updateQuote();
  });
}
bindToggle("tg-drone", "drone");
bindToggle("tg-voice", "voice");
bindToggle("tg-reel", "reel");
bindToggle("tg-rush", "rush");
bindToggle("tg-raw", "raw");
updateQuote();

// ---------- Testimonial slider ----------
const slides = document.querySelectorAll(".testi-slide");
const dotsWrap = document.getElementById("testiDots");
if (dotsWrap && slides.length) {
  slides.forEach((s, i) => {
    const dot = document.createElement("div");
    dot.className = "testi-dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => showSlide(i));
    dotsWrap.appendChild(dot);
  });
  let testiIndex = 0;
  function showSlide(i) {
    slides[testiIndex].classList.remove("active");
    dotsWrap.children[testiIndex].classList.remove("active");
    testiIndex = i;
    slides[testiIndex].classList.add("active");
    dotsWrap.children[testiIndex].classList.add("active");
  }
  setInterval(() => {
    showSlide((testiIndex + 1) % slides.length);
  }, 5000);
}

// ---------- Contact form ----------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const success = document.getElementById("formSuccess");
    if (success) success.classList.remove("hidden");
    this.reset();
  });
}

// ---------- Page load ----------
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
  const iris = document.getElementById("iris");
  if (iris) {
    setTimeout(() => {
      iris.remove();
    }, 2400);
  }
});
