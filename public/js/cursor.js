/* ==========================================================================
   ZERO-LAG MOUSE GRAPHICS ENGINE:
   1. Native OS Hardware Pointer preserved (zero input lag) + Ambient GPU Halo
   2. Cached-rect Magnetic Pull Physics & Radial Specular Card Glow
   3. Hero-Scoped Lightweight Constellation Canvas (auto-pauses off-screen)
   ========================================================================== */

export function initCursorSystem() {
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const ring = document.getElementById("nk-cursor-ring");
  const label = document.getElementById("nk-cursor-label");

  if (isFinePointer && ring && label) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let cursorRaf = 0;
    let settled = true;

    const tickRing = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.24;
      ringY += dy * 0.24;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        cursorRaf = requestAnimationFrame(tickRing);
      } else {
        settled = true;
        cursorRaf = 0;
      }
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        document.body.classList.add("cursor-active");
        if (settled) {
          settled = false;
          cursorRaf = requestAnimationFrame(tickRing);
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-active");
    });

    const interactiveSel = "a, button, [role='button'], input, select, textarea";
    document.addEventListener(
      "mouseover",
      (e) => {
        const labeledEl = e.target.closest("[data-cursor-label]");
        if (labeledEl) {
          label.textContent = labeledEl.getAttribute("data-cursor-label");
          document.body.classList.add("cursor-labeled");
          document.body.classList.remove("cursor-hover");
          return;
        }
        if (e.target.closest(interactiveSel)) {
          document.body.classList.add("cursor-hover");
          document.body.classList.remove("cursor-labeled");
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "mouseout",
      (e) => {
        const labeledEl = e.target.closest("[data-cursor-label]");
        if (labeledEl && !labeledEl.contains(e.relatedTarget)) {
          document.body.classList.remove("cursor-labeled");
        }
        if (!e.relatedTarget || !e.relatedTarget.closest?.(interactiveSel)) {
          document.body.classList.remove("cursor-hover");
        }
      },
      { passive: true }
    );

    // Cached-rect magnetic pull & specular radial glow (no layout thrashing!)
    let cachedRect = null;
    let activeEl = null;
    let hoverKind = null;

    document.addEventListener(
      "pointerover",
      (e) => {
        const mag = e.target.closest("[data-magnetic]");
        const tilt = e.target.closest("[data-tilt]");
        const target = mag || tilt;
        if (target && target !== activeEl) {
          activeEl = target;
          hoverKind = mag ? "mag" : "tilt";
          cachedRect = target.getBoundingClientRect();
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerout",
      (e) => {
        if (activeEl && !activeEl.contains(e.relatedTarget)) {
          if (hoverKind === "mag") activeEl.style.transform = "";
          activeEl = null;
          cachedRect = null;
          hoverKind = null;
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "pointermove",
      (e) => {
        if (!activeEl || !cachedRect) return;
        if (hoverKind === "mag") {
          const strength = parseFloat(activeEl.dataset.magnetic || "0.24");
          const relX = e.clientX - (cachedRect.left + cachedRect.width / 2);
          const relY = e.clientY - (cachedRect.top + cachedRect.height / 2);
          activeEl.style.transform = `translate3d(${(relX * strength).toFixed(1)}px, ${(relY * strength).toFixed(1)}px, 0)`;
        } else {
          const px = ((e.clientX - cachedRect.left) / cachedRect.width) * 100;
          const py = ((e.clientY - cachedRect.top) / cachedRect.height) * 100;
          activeEl.style.setProperty("--mx", `${px.toFixed(1)}%`);
          activeEl.style.setProperty("--my", `${py.toFixed(1)}%`);
        }
      },
      { passive: true }
    );
  }

  initHeroConstellation();
}

function initHeroConstellation() {
  const canvas = document.getElementById("constellation-canvas");
  const hero = document.getElementById("hero");
  if (!canvas || !hero) return;
  const ctx = canvas.getContext("2d");

  let w = 0;
  let h = 0;
  let visible = true;
  let rafId = 0;
  const pointer = { x: -9999, y: -9999, active: false };
  const nodeCount = window.innerWidth < 768 ? 14 : 24;
  const nodes = [];

  const resize = () => {
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = w;
    canvas.height = h;
  };
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: i % 4 === 0 ? 2.1 : 1.3,
      accent: i % 4 === 0
    });
  }

  hero.addEventListener(
    "pointermove",
    (e) => {
      const rect = hero.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    },
    { passive: true }
  );

  hero.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  const render = () => {
    if (!visible) {
      rafId = 0;
      return;
    }
    ctx.clearRect(0, 0, w, h);

    // Batch ambient lines in 1 stroke call
    ctx.beginPath();
    ctx.strokeStyle = "rgba(120, 165, 225, 0.11)";
    ctx.lineWidth = 0.7;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        if (dx * dx + dy * dy < 16900) {
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
        }
      }
    }
    ctx.stroke();

    // Pointer proximity links batched
    if (pointer.active) {
      ctx.beginPath();
      ctx.strokeStyle = "rgba(0, 229, 255, 0.24)";
      ctx.lineWidth = 0.9;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 36100) {
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
        }
      }
      ctx.stroke();
    }

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.accent ? "rgba(255, 138, 43, 0.65)" : "rgba(0, 229, 255, 0.5)";
      ctx.fill();
    }

    rafId = requestAnimationFrame(render);
  };

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !rafId) rafId = requestAnimationFrame(render);
      },
      { threshold: 0.02 }
    ).observe(hero);
  }

  rafId = requestAnimationFrame(render);
}
