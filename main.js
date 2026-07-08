// Shared across all pages: nav, WhatsApp links, scroll reveal
document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => links.classList.remove("open"))
    );
  }

  // Wire up every element with data-wa-link to a WhatsApp deep link
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const custom = el.getAttribute("data-wa-message");
    el.href = waLink(custom);
    el.target = "_blank";
    el.rel = "noopener";
  });

  // Fill contact placeholders
  document.querySelectorAll("[data-phone]").forEach((el) => (el.textContent = SITE_CONFIG.PHONE_DISPLAY));
  document.querySelectorAll("[data-email]").forEach((el) => (el.textContent = SITE_CONFIG.EMAIL));
  document.querySelectorAll("[data-address]").forEach((el) => (el.textContent = SITE_CONFIG.ADDRESS));

  // Highlight current page in nav
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });

  // Nav gains a shadow + shrinks once you scroll past the hero
  const nav = document.querySelector(".site-nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Animated stat counters (count up once when they scroll into view)
  const statNums = document.querySelectorAll(".stat .num[data-count]");
  if ("IntersectionObserver" in window && statNums.length) {
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-count"), 10);
          const suffix = el.getAttribute("data-suffix") || "";
          const duration = 1200;
          const start = performance.now();
          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          countIO.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    statNums.forEach((el) => countIO.observe(el));
  }

  // Lightbox: click any gallery image to view it large
  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const lightboxImg = lightbox.querySelector("img");
    document.body.addEventListener("click", (e) => {
      const img = e.target.closest(".gallery-grid img");
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("open");
      }
      if (e.target.closest(".lightbox-close") || e.target === lightbox) {
        lightbox.classList.remove("open");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lightbox.classList.remove("open");
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }
});

// Initialize the Supabase client once, reused by page-specific scripts
function getSupabaseClient() {
  if (!window.supabase) {
    console.error("Supabase JS library not loaded.");
    return null;
  }
  if (SITE_CONFIG.SUPABASE_URL.startsWith("YOUR_")) {
    console.warn("Supabase not configured yet — edit js/config.js with your project URL and anon key.");
  }
  return window.supabase.createClient(SITE_CONFIG.SUPABASE_URL, SITE_CONFIG.SUPABASE_ANON_KEY);
}
