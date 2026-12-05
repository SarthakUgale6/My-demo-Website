/* ==========================================================================
   ZERO-LAG NATIVE SCROLL ENGINE (IntersectionObserver + RAF Throttled Scroll)
   - Zero wheel-hijack latency: native 120Hz hardware scrolling
   - Scroll-drawn SVG Approach Pipeline (01 Connect -> 05 Grow)
   - Scroll-coupled 3D Earth parallax & telemetry tracker
   ========================================================================== */

export function initScrollGraphics(earthApi) {
  const progressBar = document.getElementById("scroll-progress-bar");
  const header = document.getElementById("site-header");
  const backTopBtn = document.getElementById("back-to-top");
  const telemetryPill = document.getElementById("header-telemetry-label");
  const earthStage = document.getElementById("earth-stage");

  const approachPath = document.getElementById("approach-svg-path");
  const approachCards = Array.from(document.querySelectorAll(".approach-card"));
  const approachSection = document.getElementById("approach-pipeline-wrap");
  let approachLen = 0;

  if (approachPath) {
    approachLen = approachPath.getTotalLength();
    approachPath.style.strokeDasharray = `${approachLen}`;
    approachPath.style.strokeDashoffset = `${approachLen}`;
  }

  const sectionLabels = [
    { id: "hero", label: "00 // GLOBAL GATEWAY" },
    { id: "introduction", label: "01 // INTRODUCTION" },
    { id: "focus-areas", label: "02 // FOCUS AREAS" },
    { id: "ecosystem", label: "03 // FIVE STAKEHOLDERS" },
    { id: "segments", label: "04 // BUSINESS SEGMENTS" },
    { id: "programs", label: "05 // PROGRAMS & CYCLE" },
    { id: "services", label: "06 // EXPERTISE & SERVICES" },
    { id: "pathways", label: "07 // PATHWAYS & HUB" },
    { id: "connect", label: "08 // COLLABORATE" }
  ].map((item) => ({ ...item, el: document.getElementById(item.id) }));

  // Lightweight IntersectionObserver for .reveal-up elements
  if ("IntersectionObserver" in window) {
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll(".reveal-up").forEach((el) => revObserver.observe(el));
  } else {
    document.querySelectorAll(".reveal-up").forEach((el) => el.classList.add("is-visible"));
  }

  let ticking = false;
  const heroEl = document.getElementById("hero");

  const updateOnScroll = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight - vh;
    const pct = docH > 0 ? Math.min(1, Math.max(0, scrollY / docH)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 36);
    }
    if (backTopBtn) {
      backTopBtn.classList.toggle("is-visible", scrollY > 480);
    }

    // Hero Earth scroll-coupled rotation when Hero is in/near view
    const heroHeight = heroEl?.offsetHeight || 820;
    if (scrollY <= heroHeight * 1.15) {
      const heroRatio = Math.min(1.1, Math.max(0, scrollY / heroHeight));
      if (earthApi) earthApi.setScrollYaw(heroRatio * 0.85);
      if (earthStage) {
        earthStage.style.transform = `translate3d(0, ${(heroRatio * 20).toFixed(1)}px, 0)`;
      }
    }

    // Approach SVG Pipeline progress
    if (approachPath && approachSection) {
      const rect = approachSection.getBoundingClientRect();
      const start = vh * 0.82;
      const end = vh * 0.25;
      const rawP = (start - rect.top) / (start - end + rect.height * 0.45);
      const p = Math.min(1, Math.max(0, rawP));
      approachPath.style.strokeDashoffset = `${(approachLen * (1 - p)).toFixed(1)}`;
      approachCards.forEach((card, idx) => {
        const threshold = idx / Math.max(1, approachCards.length - 0.5);
        card.classList.toggle("is-lit", p >= threshold * 0.82);
      });
    }

    // Active telemetry pill
    if (telemetryPill) {
      let current = sectionLabels[0];
      for (const sec of sectionLabels) {
        if (sec.el && sec.el.getBoundingClientRect().top <= vh * 0.42) {
          current = sec;
        }
      }
      if (telemetryPill.textContent !== current.label) {
        telemetryPill.textContent = current.label;
      }
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  updateOnScroll();

  return {
    scrollTo(target) {
      const el = typeof target === "string" ? document.querySelector(target) : target;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };
}
