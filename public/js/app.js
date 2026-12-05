/* ==========================================================================
   NIRVAT KRANTI FOUNDATION — MAIN APPLICATION CONTROLLER
   ========================================================================== */

import {
  FOUNDATION_META,
  HERO_LENSES,
  GLOBAL_CORRIDORS,
  APPROACH_STEPS,
  FOCUS_AREAS,
  STAKEHOLDERS,
  BUSINESS_SEGMENTS,
  PROGRAMS,
  INTERNSHIP_CYCLE,
  SERVICES,
  OBJECTIVES_SEVEN,
  PATHWAY_PROFILES,
  RESOURCE_BRIEFS
} from "./data.js";
import { initCursorSystem } from "./cursor.js";
import { initEarthDiagram } from "./earth.js";
import { initStakeholderPolyhedron } from "./ecosystem3d.js";
import { initScrollGraphics } from "./scroll.js";

const ICON_SVG = {
  users: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  spark: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/><circle cx="12" cy="12" r="3"/></svg>`,
  layers: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>`,
  globe: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  cpu: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  building: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 13v.01M9 17v.01"/></svg>`,
  compass: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  radar: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6a6 6 0 1 0 6 6"/><circle cx="12" cy="12" r="2"/><line x1="12" y1="12" x2="19" y2="5"/></svg>`,
  ship: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 1v4"/></svg>`,
  sparkles: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
  code: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  shield: `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`
};

function getSegmentVectorBackdrop(theme) {
  const palettes = {
    agro: ["#061e1b", "#10b981", "#ff8c2b"],
    manufacturing: ["#08162f", "#00e5ff", "#ff7a18"],
    trade: ["#111933", "#ffb84d", "#00e5ff"],
    exports: ["#06142c", "#00e5ff", "#ff7a18"],
    startups: ["#14102e", "#7c8cff", "#ff7a18"],
    services: ["#0b172c", "#18d2b4", "#ffb84d"]
  };
  const [bg, c1, c2] = palettes[theme] || palettes.exports;

  const motifs = {
    agro: `
      <path d="M-20 330 Q 150 250 320 290 T 620 220 L 620 420 L -20 420 Z" fill="${c1}" fill-opacity="0.14"/>
      <path d="M-20 365 Q 200 295 390 325 T 620 265" stroke="${c1}" stroke-opacity="0.45" stroke-width="1.5" fill="none"/>
      <path d="M-20 385 Q 220 315 410 345 T 620 290" stroke="${c2}" stroke-opacity="0.32" stroke-width="1.2" fill="none"/>
      <circle cx="480" cy="95" r="46" stroke="${c2}" stroke-opacity="0.35" stroke-width="1.4" fill="${c2}" fill-opacity="0.08"/>
      <circle cx="480" cy="95" r="88" stroke="${c1}" stroke-opacity="0.2" stroke-dasharray="5 7" fill="none"/>`,
    manufacturing: `
      <g stroke="${c1}" stroke-opacity="0.25" fill="none">
        <circle cx="470" cy="115" r="56" stroke-width="2" stroke-dasharray="14 6"/>
        <circle cx="470" cy="115" r="34" stroke="${c2}" stroke-opacity="0.45" stroke-width="1.8"/>
        <circle cx="385" cy="185" r="32" stroke-width="1.5" stroke-dasharray="8 5"/>
        <path d="M40 310 L 180 310 L 230 250 L 580 250" stroke="${c2}" stroke-opacity="0.38" stroke-width="1.5"/>
        <rect x="60" y="210" width="90" height="55" rx="6" fill="${c1}" fill-opacity="0.08"/>
      </g>`,
    trade: `
      <g stroke="${c1}" stroke-opacity="0.28" fill="none">
        <rect x="330" y="95" width="95" height="62" rx="4" fill="${c1}" fill-opacity="0.09"/>
        <rect x="440" y="75" width="105" height="82" rx="4" stroke="${c2}" fill="${c2}" fill-opacity="0.09"/>
        <rect x="380" y="172" width="125" height="66" rx="4" fill="${c1}" fill-opacity="0.07"/>
        <path d="M30 290 H 560" stroke="${c2}" stroke-opacity="0.35" stroke-dasharray="8 8"/>
        <path d="M70 290 L 190 190 L 330 190" stroke="${c1}" stroke-opacity="0.45" stroke-width="1.6"/>
      </g>`,
    exports: `
      <g stroke="${c1}" fill="none">
        <circle cx="455" cy="130" r="145" stroke-opacity="0.16"/>
        <circle cx="455" cy="130" r="95" stroke-opacity="0.24" stroke-dasharray="6 6"/>
        <path d="M60 280 Q 260 120 510 110" stroke="${c2}" stroke-opacity="0.6" stroke-width="2"/>
        <path d="M100 325 Q 310 195 555 170" stroke="${c1}" stroke-opacity="0.42" stroke-width="1.5"/>
        <circle cx="510" cy="110" r="6" fill="${c2}"/>
        <circle cx="60" cy="280" r="5" fill="${c1}"/>
      </g>`,
    startups: `
      <g stroke="${c1}" stroke-opacity="0.25" fill="none">
        <polygon points="460,60 540,120 505,210 415,210 380,120" fill="${c2}" fill-opacity="0.08"/>
        <circle cx="460" cy="138" r="30" stroke="${c2}" stroke-opacity="0.5"/>
      </g>`,
    services: `
      <g stroke="${c1}" stroke-opacity="0.24" fill="none">
        <rect x="340" y="85" width="56" height="230" fill="${c1}" fill-opacity="0.08"/>
        <rect x="410" y="52" width="68" height="265" stroke="${c2}" fill="${c2}" fill-opacity="0.09"/>
        <rect x="492" y="115" width="54" height="200" fill="${c1}" fill-opacity="0.07"/>
        <line x1="20" y1="315" x2="580" y2="315" stroke="${c2}" stroke-opacity="0.4"/>
      </g>`
  };

  return `
    <svg class="seg-card__svg-bg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="grad-${theme}" cx="75%" cy="25%" r="72%">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0.3"/>
          <stop offset="55%" stop-color="${c2}" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="${bg}" stop-opacity="0.98"/>
        </radialGradient>
      </defs>
      <rect width="600" height="400" fill="${bg}"/>
      <rect width="600" height="400" fill="url(#grad-${theme})"/>
      ${motifs[theme] || motifs.exports}
    </svg>
  `;
}

document.addEventListener("DOMContentLoaded", async () => {
  // 1. Hydrate Dynamic Grids from Structured Data
  renderApproach();
  renderFocusAreas();
  renderStakeholderSystem();
  renderBusinessSegments();
  renderProgramsAndCycle();
  renderServices();
  renderPathwayWizard("farmer");
  renderResources();

  // 2. Initialize Mouse Graphics & Cursor Physics
  initCursorSystem();

  // 3. Initialize Interactive 3D Earth Geographic Diagram
  const earthApi = await initEarthDiagram({
    onHubSelect(hub) {
      updateCorridorHud(hub, true);
    }
  });
  updateCorridorHud(GLOBAL_CORRIDORS[0], false);

  // 4. Initialize Scroll Graphics (Lenis + GSAP ScrollTrigger)
  const scrollCtrl = initScrollGraphics(earthApi);

  // 5. Wire Interactive Hero Lenses & Corridor Filter Pills
  wireHeroControls(earthApi);

  // 6. Wire Navigation, Command Drawer, Modals, and Enquiry Form
  wireNavigation(scrollCtrl);
  wireModals();
  wireEnquiryForm();
  wireReferenceLookup();
  refreshLiveDbStats();
});

let currentSelectedHub = GLOBAL_CORRIDORS[0];

async function refreshLiveDbStats() {
  const badge = document.getElementById("db-live-counter");
  if (!badge) return;
  try {
    const res = await fetch("/api/corridors");
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.ok) {
      badge.textContent = `NETLIFY POSTGRES LIVE · ${data.totalEnquiries} REGISTERED`;
    }
  } catch {
    /* Static preview fallback */
  }
}

async function trackCorridorClick(hub) {
  if (!hub) return;
  try {
    await fetch("/api/corridors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hubId: hub.id, hubName: hub.name, region: hub.region })
    });
  } catch {
    /* Non-blocking telemetry */
  }
}

function renderApproach() {
  const container = document.getElementById("approach-grid");
  if (!container) return;
  container.innerHTML = APPROACH_STEPS.map(
    (step) => `
    <article class="approach-card reveal-up" data-tilt>
      <div class="approach-node">${step.num}</div>
      <h3>${step.title}</h3>
      <p>${step.desc}</p>
    </article>`
  ).join("");
}

function renderFocusAreas() {
  const container = document.getElementById("focus-grid");
  if (!container) return;
  container.innerHTML = FOCUS_AREAS.map(
    (item) => `
    <article class="focus-card reveal-up" data-tilt>
      <div>
        <div class="focus-card__top">
          <div class="focus-icon-box">${ICON_SVG[item.icon]}</div>
          <span class="focus-num">${item.num}</span>
        </div>
        <h3 style="margin-top:22px">${item.title}</h3>
        <p>${item.desc}</p>
      </div>
      <a href="${item.target}" class="focus-link" data-scroll-link="${item.target}">
        Explore Track <span aria-hidden="true">&rarr;</span>
      </a>
    </article>`
  ).join("");
}

let polyhedronCtrl = null;
function renderStakeholderSystem() {
  const tabsContainer = document.getElementById("stakeholder-tabs");
  const monolithContainer = document.getElementById("monolith-bars");
  if (!tabsContainer || !monolithContainer) return;

  polyhedronCtrl = initStakeholderPolyhedron();

  tabsContainer.innerHTML = STAKEHOLDERS.map(
    (s, idx) => `
    <button class="stakeholder-tab ${idx === 0 ? "is-active" : ""}" data-stakeholder-idx="${idx}" type="button">
      <span class="stakeholder-tab__num">${s.num}</span>
      <div>
        <div class="stakeholder-tab__title">${s.name}</div>
        <div class="stakeholder-tab__sub">${s.short}</div>
      </div>
      <span style="margin-left:auto;font-family:var(--font-mono);font-size:0.75rem;color:var(--ink-light-muted)">&rarr;</span>
    </button>`
  ).join("");

  const heights = [48, 60, 74, 88, 100];
  monolithContainer.innerHTML = STAKEHOLDERS.map(
    (s, idx) => `
    <div class="monolith-col ${idx === 0 ? "is-active" : ""}" data-stakeholder-idx="${idx}" role="button" tabindex="0" aria-label="Select ${s.name}">
      <div class="monolith-pillar" style="height:${heights[idx]}%">
        <span class="font-mono" style="font-size:0.68rem;font-weight:700">${s.num}</span>
      </div>
      <span class="monolith-label">${s.name.slice(0, 6)}</span>
    </div>`
  ).join("");

  const selectStakeholder = (idx) => {
    const item = STAKEHOLDERS[idx];
    if (!item) return;

    document.querySelectorAll("[data-stakeholder-idx]").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.stakeholderIdx) === idx);
    });

    if (polyhedronCtrl) polyhedronCtrl.setActive(idx);

    const detailEl = document.getElementById("stakeholder-detail");
    if (detailEl) {
      detailEl.innerHTML = `
        <div class="stakeholder-detail__tag">${item.num} // ${item.short}</div>
        <h3 class="stakeholder-detail__motto">${item.motto}</h3>
        <p class="stakeholder-detail__desc">${item.desc}</p>
        <ul class="stakeholder-bullets">
          ${item.bullets
            .map((b) => `<li><span class="check-badge">&#10003;</span><span>${b}</span></li>`)
            .join("")}
        </ul>
        <button class="btn btn--primary" data-prefill-enquiry="${item.enquiryCategory}" data-magnetic="0.25" type="button">
          ${item.cta} <span aria-hidden="true">&rarr;</span>
        </button>
      `;
    }
  };

  document.querySelectorAll("[data-stakeholder-idx]").forEach((el) => {
    el.addEventListener("click", () => selectStakeholder(Number(el.dataset.stakeholderIdx)));
  });

  selectStakeholder(0);
}

function renderBusinessSegments() {
  const container = document.getElementById("segments-bento");
  if (!container) return;
  container.innerHTML = BUSINESS_SEGMENTS.map(
    (seg, i) => `
    <article class="seg-card seg-card--${i + 1} reveal-up" data-segment-id="${seg.id}" data-cursor-label="INSPECT">
      <div class="seg-card__art">
        ${getSegmentVectorBackdrop(seg.svgTheme)}
        <img
          class="seg-card__img"
          src="${seg.image}"
          alt="${seg.title}"
          loading="lazy"
          onerror="this.style.display='none'"
        />
        <div class="seg-card__scrim"></div>
      </div>
      <div class="seg-card__head">
        <span class="font-mono" style="font-size:0.78rem;font-weight:700;color:var(--saffron)">${seg.num}</span>
        <span class="seg-pill">${seg.badge}</span>
      </div>
      <div class="seg-card__body">
        <h3>${seg.title}</h3>
        <p>${seg.summary}</p>
        <button class="seg-cta-inline" type="button" data-open-segment="${seg.id}">
          Inspect Sector Scope <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </article>`
  ).join("");

  container.addEventListener("click", (e) => {
    const card = e.target.closest("[data-segment-id]");
    if (!card) return;
    openSegmentModal(card.dataset.segmentId);
  });
}

function renderProgramsAndCycle() {
  const progContainer = document.getElementById("programs-grid");
  if (progContainer) {
    progContainer.innerHTML = PROGRAMS.map(
      (p) => `
      <article class="program-card reveal-up" data-tilt>
        <div>
          <span class="program-phase">${p.phase}</span>
          <h3 class="font-display" style="font-size:1.3rem;font-weight:700;margin:10px 0">${p.title}</h3>
          <p style="font-size:0.9rem;color:var(--ink-dark-muted)">${p.desc}</p>
        </div>
        <div>
          <div class="program-tags" style="margin-bottom:16px">
            ${p.tags.map((t) => `<span class="program-tag">${t}</span>`).join("")}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border-light)">
            <span class="font-mono" style="font-size:0.68rem;color:var(--ink-dark-muted)">${p.duration}</span>
            <button class="font-mono" style="font-size:0.72rem;font-weight:700;color:var(--saffron)" data-prefill-enquiry="Program Enquiry: ${p.title}" type="button">ENQUIRE &rarr;</button>
          </div>
        </div>
      </article>`
    ).join("");
  }

  const cycleBtns = document.getElementById("cycle-months");
  const cycleOut = document.getElementById("cycle-output");
  if (!cycleBtns || !cycleOut) return;

  cycleBtns.innerHTML = INTERNSHIP_CYCLE.map(
    (c, idx) => `
    <button class="cycle-btn ${idx === 0 ? "is-active" : ""}" data-cycle-idx="${idx}" type="button">
      <span class="cycle-btn__m">${c.month}</span>
      <span class="cycle-btn__t">${c.title}</span>
    </button>`
  ).join("");

  const selectMonth = (idx) => {
    const item = INTERNSHIP_CYCLE[idx];
    if (!item) return;
    cycleBtns.querySelectorAll(".cycle-btn").forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.cycleIdx) === idx);
    });
    cycleOut.innerHTML = `
      <div>
        <div class="font-mono" style="font-size:0.72rem;color:var(--saffron);margin-bottom:6px">${item.month.toUpperCase()} // EXECUTION FOCUS</div>
        <h4 class="font-display" style="font-size:1.35rem;font-weight:700;margin-bottom:8px">${item.title}</h4>
        <p style="color:var(--ink-light-muted);font-size:0.94rem">${item.focus}</p>
      </div>
      <div style="padding:18px;border-radius:var(--r-md);background:rgba(0,229,255,0.06);border:1px solid rgba(0,229,255,0.24)">
        <div class="font-mono" style="font-size:0.66rem;color:var(--cyan);margin-bottom:6px">PRIMARY DELIVERABLE</div>
        <div class="font-display" style="font-weight:600;color:var(--ink-light)">${item.deliverable}</div>
      </div>
    `;
  };

  cycleBtns.querySelectorAll(".cycle-btn").forEach((b) => {
    b.addEventListener("click", () => selectMonth(Number(b.dataset.cycleIdx)));
  });
  selectMonth(0);
}

function renderServices() {
  const container = document.getElementById("services-grid");
  if (!container) return;
  container.innerHTML = SERVICES.map(
    (s) => `
    <article class="service-card reveal-up" data-tilt>
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
          <div class="service-card__icon">${ICON_SVG[s.icon]}</div>
          <span class="font-mono" style="font-size:0.78rem;color:var(--cyan)">${s.num}</span>
        </div>
        <h3 class="font-display" style="font-size:1.25rem;font-weight:700;margin-bottom:10px">${s.title}</h3>
        <p style="font-size:0.9rem;color:var(--ink-light-muted)">${s.desc}</p>
      </div>
      <button class="focus-link" data-prefill-enquiry="Service: ${s.title}" type="button">
        Request Scope &rarr;
      </button>
    </article>`
  ).join("");
}

function renderPathwayWizard(activeKey) {
  const rolesWrap = document.getElementById("pathway-roles");
  const outWrap = document.getElementById("pathway-output");
  if (!rolesWrap || !outWrap) return;

  rolesWrap.innerHTML = Object.entries(PATHWAY_PROFILES)
    .map(
      ([k, val]) => `
      <button class="pathway-role-btn ${k === activeKey ? "is-active" : ""}" data-pathway-key="${k}" type="button">
        ${val.label}
      </button>`
    )
    .join("");

  const profile = PATHWAY_PROFILES[activeKey];
  outWrap.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:20px">
      <div>
        <span class="font-mono" style="font-size:0.7rem;color:var(--saffron);text-transform:uppercase">RECOMMENDED ROADMAP</span>
        <h3 class="font-display" style="font-size:1.45rem;font-weight:700;margin-top:4px">${profile.headline}</h3>
      </div>
      <button class="btn btn--primary btn--sm" data-prefill-enquiry="${profile.category}" type="button">
        Start This Pathway &rarr;
      </button>
    </div>
    <div class="pathway-steps-grid">
      ${profile.steps
        .map(
          (st) => `
        <div class="pathway-step">
          <div class="font-mono" style="font-size:0.72rem;font-weight:700;color:var(--saffron);margin-bottom:6px">${st.step}</div>
          <p style="font-size:0.88rem;color:var(--ink-dark-muted)">${st.detail}</p>
        </div>`
        )
        .join("")}
    </div>
  `;

  rolesWrap.querySelectorAll(".pathway-role-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderPathwayWizard(btn.dataset.pathwayKey));
  });
}

function renderResources() {
  const grid = document.getElementById("resources-grid");
  const searchInput = document.getElementById("resource-search");
  const filterWrap = document.getElementById("resource-filters");
  if (!grid || !searchInput || !filterWrap) return;

  const categories = ["All", ...new Set(RESOURCE_BRIEFS.map((r) => r.category))];
  let selectedCat = "All";
  let query = "";

  const drawFilters = () => {
    filterWrap.innerHTML = categories
      .map(
        (cat) => `
      <button class="corridor-pill ${cat === selectedCat ? "is-active" : ""}" data-res-cat="${cat}" type="button">
        ${cat}
      </button>`
      )
      .join("");

    filterWrap.querySelectorAll("[data-res-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCat = btn.dataset.resCat;
        drawFilters();
        drawCards();
      });
    });
  };

  const drawCards = () => {
    const filtered = RESOURCE_BRIEFS.filter((item) => {
      const catOk = selectedCat === "All" || item.category === selectedCat;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;color:var(--ink-light-muted)">No starter intelligence briefs match "${query}".</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (r) => `
      <article class="resource-card" data-tilt>
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
            <span class="seg-pill">${r.category}</span>
            <span class="font-mono" style="font-size:0.68rem;color:var(--ink-light-muted)">${r.readTime}</span>
          </div>
          <div class="font-mono" style="font-size:0.66rem;color:var(--gold);margin-bottom:6px">${r.tag}</div>
          <h3 class="font-display" style="font-size:1.15rem;font-weight:700;margin-bottom:10px">${r.title}</h3>
          <p style="font-size:0.88rem;color:var(--ink-light-muted)">${r.summary}</p>
        </div>
        <button class="focus-link" data-open-brief="${r.id}" type="button">
          Read Framework Brief &rarr;
        </button>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-open-brief]").forEach((btn) => {
      btn.addEventListener("click", () => openBriefModal(btn.dataset.openBrief));
    });
  };

  searchInput.addEventListener("input", (e) => {
    query = e.target.value;
    drawCards();
  });

  drawFilters();
  drawCards();
}

function updateCorridorHud(hub, recordTelemetry = false) {
  const nameEl = document.getElementById("corridor-hub-name");
  const metaEl = document.getElementById("corridor-meta");
  const tagsEl = document.getElementById("corridor-tags");
  const noteEl = document.getElementById("corridor-note");
  if (!hub || !nameEl) return;

  currentSelectedHub = hub;
  nameEl.innerHTML = `<span class="pulse-dot"></span> ${hub.name}, ${hub.country}`;
  metaEl.textContent = `${hub.mode} · ${hub.lat.toFixed(2)}°, ${hub.lon.toFixed(2)}°`;
  if (noteEl) noteEl.textContent = hub.note;
  if (tagsEl) {
    tagsEl.innerHTML = hub.commodities.map((c) => `<span class="corridor-tag">${c}</span>`).join("");
  }
  if (recordTelemetry) {
    trackCorridorClick(hub);
  }
}

function wireHeroControls(earthApi) {
  // Lens Buttons (Corridors / 5-Stakeholders / Multi-Sector Cargo)
  const lensBtns = document.querySelectorAll("[data-hero-lens]");
  const titleEl = document.getElementById("hero-title-dynamic");
  const subEl = document.getElementById("hero-subtitle-dynamic");
  const eyebrowEl = document.getElementById("hero-eyebrow-tag");

  lensBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.heroLens);
      const lens = HERO_LENSES[idx];
      if (!lens) return;
      lensBtns.forEach((b) => b.classList.toggle("is-active", Number(b.dataset.heroLens) === idx));

      if (eyebrowEl) eyebrowEl.textContent = lens.eyebrow;
      if (titleEl) {
        titleEl.innerHTML = `${lens.titleStart} <span class="hero-title__italic text-gradient-saffron">${lens.titleAccent}</span> <span class="text-gradient-cyan">${lens.titleEnd}</span>`;
      }
      if (subEl) subEl.textContent = lens.subtitle;
      if (earthApi) earthApi.setLens(lens.mode);
    });
  });

  // Region Filter Pills under 3D Earth
  document.querySelectorAll("[data-region-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      const region = pill.dataset.regionFilter;
      document.querySelectorAll("[data-region-filter]").forEach((p) => {
        p.classList.toggle("is-active", p.dataset.regionFilter === region);
      });
      if (earthApi) earthApi.setRegion(region);
      const hub = region === "all" ? GLOBAL_CORRIDORS[0] : GLOBAL_CORRIDORS.find((c) => c.region === region);
      if (hub) updateCorridorHud(hub, true);
    });
  });

  const resetBtn = document.getElementById("earth-reset-btn");
  if (resetBtn && earthApi) {
    resetBtn.addEventListener("click", () => earthApi.resetToIndia());
  }
}

function wireNavigation(scrollCtrl) {
  const drawer = document.getElementById("command-drawer");
  const openBtn = document.getElementById("menu-open-btn");
  const closeBtn = document.getElementById("menu-close-btn");

  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
  };

  if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      closeModal();
    }
  });

  // Smooth scrolling for all anchors & drawer links
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-scroll-link]");
    if (link) {
      e.preventDefault();
      const target = link.getAttribute("data-scroll-link");
      setDrawer(false);
      if (scrollCtrl) scrollCtrl.scrollTo(target);
    }

    const prefill = e.target.closest("[data-prefill-enquiry]");
    if (prefill) {
      const cat = prefill.getAttribute("data-prefill-enquiry");
      const select = document.getElementById("enquiry-category");
      if (select && cat) {
        let matched = false;
        for (const opt of select.options) {
          if (opt.value.toLowerCase().includes(cat.toLowerCase()) || cat.toLowerCase().includes(opt.value.toLowerCase())) {
            select.value = opt.value;
            matched = true;
            break;
          }
        }
        if (!matched) {
          const subjectInput = document.getElementById("enquiry-subject");
          if (subjectInput) subjectInput.value = cat;
        }
      }
      setDrawer(false);
      closeModal();
      if (scrollCtrl) scrollCtrl.scrollTo("#connect");
    }
  });

  const backTop = document.getElementById("back-to-top");
  if (backTop && scrollCtrl) {
    backTop.addEventListener("click", () => scrollCtrl.scrollTo("#hero"));
  }
}

/* Modal System (About/Objectives, Segment Inspector, Brief Reader, Legal) */
function openModal(html) {
  const backdrop = document.getElementById("nk-modal-backdrop");
  const body = document.getElementById("nk-modal-body");
  if (!backdrop || !body) return;
  body.innerHTML = html;
  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const backdrop = document.getElementById("nk-modal-backdrop");
  if (!backdrop) return;
  backdrop.classList.remove("is-open");
  backdrop.setAttribute("aria-hidden", "true");
}

function openSegmentModal(segmentId) {
  const seg = BUSINESS_SEGMENTS.find((s) => s.id === segmentId);
  if (!seg) return;
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
      <span class="seg-pill">${seg.num} // ${seg.badge}</span>
      <button id="modal-close-inline" class="btn btn--glass btn--sm" type="button">Close &times;</button>
    </div>
    <h2 class="font-display" style="font-size:1.85rem;font-weight:700;margin-bottom:12px">${seg.title}</h2>
    <p style="color:var(--ink-light-muted);margin-bottom:20px">${seg.deepDive}</p>
    <div style="margin-bottom:24px">
      <div class="font-mono" style="font-size:0.7rem;color:var(--saffron);margin-bottom:10px">KEY CAPABILITY PRIORITIES</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
        ${seg.keyNeeds.map((n) => `<div style="padding:12px;border-radius:10px;background:rgba(255,255,255,0.04);border:1px solid var(--border-dark);font-size:0.88rem">&#10003; ${n}</div>`).join("")}
      </div>
    </div>
    <button class="btn btn--primary" data-prefill-enquiry="Segment Membership: ${seg.title}" type="button">
      Connect Under ${seg.title} &rarr;
    </button>
  `);
}

function openBriefModal(briefId) {
  const b = RESOURCE_BRIEFS.find((r) => r.id === briefId);
  if (!b) return;
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
      <span class="seg-pill">${b.category} · ${b.readTime}</span>
      <button id="modal-close-inline" class="btn btn--glass btn--sm" type="button">Close &times;</button>
    </div>
    <div class="font-mono" style="font-size:0.7rem;color:var(--gold);margin-bottom:6px">${b.tag}</div>
    <h2 class="font-display" style="font-size:1.75rem;font-weight:700;margin-bottom:14px">${b.title}</h2>
    <p style="color:var(--ink-light-muted);margin-bottom:20px">${b.summary}</p>
    <div class="font-mono" style="font-size:0.7rem;color:var(--cyan);margin-bottom:10px">KEY TAKEAWAYS</div>
    <ul style="list-style:none;display:flex;flex-direction:column;gap:10px;margin-bottom:24px">
      ${b.highlights.map((h) => `<li style="padding:12px 14px;border-radius:10px;background:rgba(0,229,255,0.06);border:1px solid rgba(0,229,255,0.2);font-size:0.9rem">${h}</li>`).join("")}
    </ul>
    <button class="btn btn--primary" data-prefill-enquiry="Resource Enquiry: ${b.title}" type="button">
      Request Full Advisory Brief &rarr;
    </button>
  `);
}

function openAboutModal() {
  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
      <span class="seg-pill">SECTION 8 FOUNDATION CHARTER</span>
      <button id="modal-close-inline" class="btn btn--glass btn--sm" type="button">Close &times;</button>
    </div>
    <h2 class="font-display" style="font-size:1.9rem;font-weight:700;margin-bottom:10px">${FOUNDATION_META.legalName}</h2>
    <p class="font-mono" style="font-size:0.75rem;color:var(--cyan);margin-bottom:20px">CIN: ${FOUNDATION_META.cin} · NGO Darpan ID: ${FOUNDATION_META.darpanId}</p>
    <div style="display:grid;gap:16px;margin-bottom:24px">
      <div style="padding:18px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border-dark)">
        <div class="font-mono" style="font-size:0.68rem;color:var(--saffron);margin-bottom:6px">VISION</div>
        <p style="font-size:0.94rem">${FOUNDATION_META.vision}</p>
      </div>
      <div style="padding:18px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border-dark)">
        <div class="font-mono" style="font-size:0.68rem;color:var(--cyan);margin-bottom:6px">MISSION</div>
        <p style="font-size:0.94rem">${FOUNDATION_META.mission}</p>
      </div>
    </div>
    <div class="font-mono" style="font-size:0.72rem;color:var(--gold);margin-bottom:12px">SEVEN CORE OBJECTIVES</div>
    <ol style="padding-left:20px;display:flex;flex-direction:column;gap:8px;color:var(--ink-light-muted);font-size:0.9rem;margin-bottom:22px">
      ${OBJECTIVES_SEVEN.map((obj) => `<li>${obj}</li>`).join("")}
    </ol>
    <p style="font-size:0.82rem;color:var(--ink-light-subtle)">Registered Office: ${FOUNDATION_META.address}</p>
  `);
}

function wireModals() {
  const backdrop = document.getElementById("nk-modal-backdrop");
  if (!backdrop) return;
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || e.target.id === "modal-close-inline") {
      closeModal();
    }
  });
  document.querySelectorAll("[data-open-about]").forEach((btn) => {
    btn.addEventListener("click", () => openAboutModal());
  });
  document.querySelectorAll("[data-open-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kind = btn.dataset.openLegal;
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <span class="seg-pill">GOVERNANCE & COMPLIANCE</span>
          <button id="modal-close-inline" class="btn btn--glass btn--sm" type="button">Close &times;</button>
        </div>
        <h2 class="font-display" style="font-size:1.6rem;font-weight:700;margin-bottom:12px">${kind}</h2>
        <p style="color:var(--ink-light-muted);font-size:0.92rem;margin-bottom:14px">
          ${FOUNDATION_META.legalName} operates as a registered Section 8 Not-for-Profit Company (CIN: ${FOUNDATION_META.cin}, NGO Darpan ID: ${FOUNDATION_META.darpanId}) headquartered at ${FOUNDATION_META.address}.
        </p>
        <p style="color:var(--ink-light-muted);font-size:0.92rem">
          All service engagements, deliverables, internship selections, and institutional collaborations remain subject to formal department review and agreed scope-of-work documentation. Knowledge briefs shown on this platform serve as educational starter frameworks.
        </p>
      `);
    });
  });
}

function wireEnquiryForm() {
  const form = document.getElementById("nk-enquiry-form");
  const statusBox = document.getElementById("enquiry-confirmation");
  const submitBtn = document.getElementById("enquiry-submit-btn");
  if (!form || !statusBox) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const mobile = String(data.get("mobile") || "").trim();
    const organization = String(data.get("organization") || "").trim();
    const category = String(data.get("category") || "General Participation");
    const subject = String(data.get("subject") || "Ecosystem Participation");
    const message = String(data.get("message") || "").trim();

    if (!name || !email) return;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Saving to Netlify Database...";
    }

    let refId = `NK-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    let persistedToDb = false;

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          mobile,
          organization,
          category,
          subject,
          message,
          corridorInterest: currentSelectedHub ? `${currentSelectedHub.name} (${currentSelectedHub.country})` : null
        })
      });

      if (res.ok) {
        const json = await res.json();
        if (json?.enquiry?.ref_id) {
          refId = json.enquiry.ref_id;
          persistedToDb = true;
          refreshLiveDbStats();
        }
      }
    } catch {
      /* Offline/static fallback handled gracefully below */
    }

    try {
      const existing = JSON.parse(localStorage.getItem("nk_enquiries") || "[]");
      existing.unshift({ refId, name, email, category, subject, persistedToDb, submittedAt: new Date().toISOString() });
      localStorage.setItem("nk_enquiries", JSON.stringify(existing.slice(0, 10)));
    } catch {
      /* Ignore storage restrictions */
    }

    const waText = encodeURIComponent(
      `Hello Niryat Kranti Foundation,\nRef: ${refId}\nCategory: ${category}\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`
    );

    statusBox.style.display = "block";
    statusBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px">
        <span class="font-mono" style="font-size:0.74rem;color:var(--emerald);font-weight:700">
          &#10003; ${persistedToDb ? "SAVED IN NETLIFY POSTGRES" : "APPLICATION REGISTERED"} · ${refId}
        </span>
      </div>
      <p style="font-size:0.88rem;color:var(--ink-light);margin-bottom:12px">
        Thank you, <strong>${name}</strong>. Your ${category} dossier has been stored with reference <code>${refId}</code>. You can verify it anytime below or dispatch directly to our Nashik secretariat.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:10px">
        <a href="${FOUNDATION_META.whatsappUrl}?text=${waText}" target="_blank" rel="noopener" class="btn btn--primary btn--sm">Dispatch via WhatsApp &rarr;</a>
        <a href="mailto:${FOUNDATION_META.email}?subject=${encodeURIComponent(`[${refId}] ${subject}`)}" class="btn btn--glass btn--sm">Open Email Client</a>
      </div>
    `;

    const refInput = document.getElementById("ref-lookup-input");
    if (refInput) refInput.value = refId;

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = "Register Application &amp; Save to Database &rarr;";
    }
    form.reset();
  });
}

function wireReferenceLookup() {
  const form = document.getElementById("ref-lookup-form");
  const input = document.getElementById("ref-lookup-input");
  const out = document.getElementById("ref-lookup-result");
  if (!form || !input || !out) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ref = input.value.trim().toUpperCase();
    if (!ref) return;
    out.textContent = "Checking Netlify Postgres...";

    try {
      const res = await fetch(`/api/enquiries?ref=${encodeURIComponent(ref)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.found && data.enquiry) {
          const dt = new Date(data.enquiry.created_at).toLocaleString();
          out.innerHTML = `<span style="color:var(--emerald)">&#10003; Verified (${data.enquiry.status.toUpperCase()}):</span> ${data.enquiry.category} · Logged ${dt}`;
          return;
        }
      }
      out.innerHTML = `<span style="color:var(--gold)">No database record found for ${ref}.</span>`;
    } catch {
      out.innerHTML = `<span style="color:var(--ink-light-muted)">Database lookup requires live Netlify Functions environment.</span>`;
    }
  });
}
