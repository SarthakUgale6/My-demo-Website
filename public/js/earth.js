/* ==========================================================================
   INTERACTIVE 3D EARTH GEOGRAPHIC DIAGRAM (Three.js + TopoJSON)
   - High-DPI procedural Earth map rendered directly from world-atlas TopoJSON
   - Highlighted India origin hub (Nashik / Mumbai) + 12 global trade arcs
   - Animated cargo pulses + 3D Fresnel atmosphere + graticule shell
   - Instant cursor-reactive rotation + click-drag inertia + raycast hub pins
   - Dynamic Hero Lens overlays (Corridors / 5-Stakeholder Orbit / Maritime)
   ========================================================================== */

import * as THREE from "../vendor/three.module.min.js";
import { INDIA_ORIGIN, GLOBAL_CORRIDORS } from "./data.js";

const DEG2RAD = Math.PI / 180;
const GLOBE_RADIUS = 1.68;

/**
 * Matches Three.js SphereGeometry UV mapping exactly:
 * u = (lon + 180) / 360 -> phi = (lon + 180) * DEG2RAD
 * v = (lat + 90) / 180  -> theta = (90 - lat) * DEG2RAD
 */
export function latLonToVector3(lat, lon, radius = GLOBE_RADIUS) {
  const phi = (lon + 180) * DEG2RAD;
  const theta = (90 - lat) * DEG2RAD;
  const x = -radius * Math.cos(phi) * Math.sin(theta);
  const y = radius * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

function focusRotationForLatLon(lat, lon) {
  const v = latLonToVector3(lat, lon, 1);
  return {
    y: Math.atan2(-v.x, v.z),
    x: THREE.MathUtils.clamp(lat * DEG2RAD * 0.68, -0.52, 0.52)
  };
}

/* Draws real geographic landmass + country borders + India highlight into a crisp 1024x512 CanvasTexture */
async function buildGeographicTextures() {
  const width = 1024;
  const height = 512;

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const ctx = albedoCanvas.getContext("2d");

  // Deep midnight-ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#040b18");
  oceanGrad.addColorStop(0.5, "#07152e");
  oceanGrad.addColorStop(1, "#040b18");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle bathymetric graticules directly on surface
  ctx.strokeStyle = "rgba(0, 229, 255, 0.09)";
  ctx.lineWidth = 0.8;
  for (let lon = -180; lon <= 180; lon += 20) {
    const x = ((lon + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 20) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(255, 122, 24, 0.16)";
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  try {
    const res = await fetch("./assets/data/countries-110m.json");
    const topology = await res.json();
    const countries = window.topojson.feature(topology, topology.objects.countries);

    const projectX = (lon) => ((lon + 180) / 360) * width;
    const projectY = (lat) => ((90 - lat) / 180) * height;

    const drawRing = (targetCtx, ring) => {
      for (let i = 0; i < ring.length; i++) {
        const [lon, lat] = ring[i];
        const x = projectX(lon);
        const y = projectY(lat);
        if (i === 0) {
          targetCtx.moveTo(x, y);
        } else {
          const prevLon = ring[i - 1][0];
          if (Math.abs(lon - prevLon) > 180) {
            targetCtx.moveTo(x, y);
          } else {
            targetCtx.lineTo(x, y);
          }
        }
      }
      targetCtx.closePath();
    };

    const traceGeometry = (targetCtx, geom) => {
      targetCtx.beginPath();
      if (geom.type === "Polygon") {
        geom.coordinates.forEach((ring) => drawRing(targetCtx, ring));
      } else if (geom.type === "MultiPolygon") {
        geom.coordinates.forEach((poly) => poly.forEach((ring) => drawRing(targetCtx, ring)));
      }
    };

    for (const feat of countries.features) {
      const isIndia = feat.id === "356" || feat.properties?.name === "India";

      traceGeometry(ctx, feat.geometry);
      if (isIndia) {
        ctx.fillStyle = "#164659";
        ctx.fill();
        ctx.strokeStyle = "#ff8f32";
        ctx.lineWidth = 2.0;
        ctx.stroke();
      } else {
        ctx.fillStyle = "#0e2242";
        ctx.fill();
        ctx.strokeStyle = "rgba(0, 229, 255, 0.34)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
    }
  } catch (err) {
    console.warn("TopoJSON load fallback:", err);
  }

  const albedoTex = new THREE.CanvasTexture(albedoCanvas);
  albedoTex.colorSpace = THREE.SRGBColorSpace;
  return { albedoTex };
}

export async function initEarthDiagram({ onHubSelect } = {}) {
  const stage = document.getElementById("earth-stage");
  const canvas = document.getElementById("earth-canvas");
  const pinsLayer = document.getElementById("earth-pins-layer");
  if (!stage || !canvas) return null;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 5.15);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  let stageSize = 520;
  const resize = () => {
    const rect = stage.getBoundingClientRect();
    stageSize = Math.max(280, Math.round(rect.width));
    renderer.setSize(stageSize, stageSize, false);
    camera.aspect = 1;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  // Lighting: Key Solar Saffron-White + Cool Cyan Rim
  scene.add(new THREE.AmbientLight(0x88b4ff, 1.45));
  const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.1);
  keyLight.position.set(5, 3, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x00e5ff, 1.35);
  rimLight.position.set(-5, -2, -4);
  scene.add(rimLight);

  // Main Globe Group (rotates around center)
  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  // 1. Earth Sphere with Geographic Cartography
  const { albedoTex } = await buildGeographicTextures();
  const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 48, 48);
  const earthMat = new THREE.MeshPhongMaterial({
    map: albedoTex,
    specular: new THREE.Color(0x1f558c),
    shininess: 22
  });
  const earthMesh = new THREE.Mesh(earthGeo, earthMat);
  globeGroup.add(earthMesh);

  // 2. Subtle outer Graticule Wireframe Shell
  const graticuleGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.012, 20, 12);
  const graticuleMat = new THREE.MeshBasicMaterial({
    color: 0x00e5ff,
    wireframe: true,
    transparent: true,
    opacity: 0.06
  });
  globeGroup.add(new THREE.Mesh(graticuleGeo, graticuleMat));

  // 3. Custom GLSL Atmospheric Fresnel Halo
  const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.11, 42, 42);
  const atmosMat = new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: {
      cColor: { value: new THREE.Color(0x00d9ff) },
      sColor: { value: new THREE.Color(0xff7a18) }
    },
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      uniform vec3 cColor;
      uniform vec3 sColor;
      void main() {
        float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
        vec3 col = mix(cColor, sColor, clamp(vNormal.x * 0.5 + 0.35, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0) * intensity * 0.95;
      }
    `
  });
  scene.add(new THREE.Mesh(atmosGeo, atmosMat));

  // 4. Trade Corridors Layer (India Origin -> 12 Global Hubs)
  const corridorsGroup = new THREE.Group();
  globeGroup.add(corridorsGroup);

  const originPos = latLonToVector3(INDIA_ORIGIN.lat, INDIA_ORIGIN.lon, GLOBE_RADIUS * 1.006);

  // Origin Beacon
  const originBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.046, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xff7a18 })
  );
  originBeacon.position.copy(originPos);
  corridorsGroup.add(originBeacon);

  const originRing = new THREE.Mesh(
    new THREE.RingGeometry(0.06, 0.095, 32),
    new THREE.MeshBasicMaterial({ color: 0xffb84d, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
  );
  originRing.position.copy(originPos.clone().multiplyScalar(1.005));
  originRing.lookAt(originPos.clone().multiplyScalar(2));
  corridorsGroup.add(originRing);

  const hubObjects = [];
  const packets = [];
  const pickTargets = [];

  GLOBAL_CORRIDORS.forEach((hub, idx) => {
    const destPos = latLonToVector3(hub.lat, hub.lon, GLOBE_RADIUS * 1.006);
    const dist = originPos.distanceTo(destPos);

    // Midpoint raised radially for true geodesic arc
    const mid = originPos.clone().add(destPos).multiplyScalar(0.5);
    const arcHeight = GLOBE_RADIUS + Math.min(0.88, dist * 0.34);
    mid.normalize().multiplyScalar(arcHeight);

    const curve = new THREE.QuadraticBezierCurve3(originPos, mid, destPos);
    const arcGeo = new THREE.TubeGeometry(curve, 26, 0.0065, 4, false);
    const arcMat = new THREE.MeshBasicMaterial({
      color: idx % 2 === 0 ? 0x00e5ff : 0xff9a3c,
      transparent: true,
      opacity: 0.5
    });
    const arcMesh = new THREE.Mesh(arcGeo, arcMat);
    corridorsGroup.add(arcMesh);

    // Destination Hub Beacon
    const markerMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    const marker = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 14), markerMat);
    marker.position.copy(destPos);
    marker.userData = { hub };
    corridorsGroup.add(marker);
    pickTargets.push(marker);

    // Invisible larger hit target for effortless hover/click
    const hitSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 8, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitSphere.position.copy(destPos);
    hitSphere.userData = { hub };
    corridorsGroup.add(hitSphere);
    pickTargets.push(hitSphere);

    // Moving Trade Cargo Packet along arc
    const packet = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    corridorsGroup.add(packet);
    packets.push({
      mesh: packet,
      curve,
      t: (idx * 0.17) % 1,
      speed: 0.16 + (idx % 3) * 0.04,
      hub
    });

    hubObjects.push({ hub, marker, markerMat, arcMesh, arcMat, destPos });
  });

  // 5. Stakeholder Satellite Polyhedron Ring (activated in "ecosystem" lens)
  const ecosystemOrbitGroup = new THREE.Group();
  ecosystemOrbitGroup.visible = false;
  globeGroup.add(ecosystemOrbitGroup);

  const satColors = [0xff7a18, 0x00e5ff, 0x10b981, 0xffb84d, 0x7c8cff];
  const satPositions = [];
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const rad = GLOBE_RADIUS * 1.28;
    const pos = new THREE.Vector3(Math.cos(angle) * rad, Math.sin(angle * 2) * 0.52, Math.sin(angle) * rad);
    satPositions.push(pos);
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 20, 20),
      new THREE.MeshStandardMaterial({
        color: satColors[i],
        emissive: satColors[i],
        emissiveIntensity: 0.4,
        roughness: 0.25,
        metalness: 0.55
      })
    );
    node.position.copy(pos);
    ecosystemOrbitGroup.add(node);
  }
  for (let i = 0; i < 5; i++) {
    for (let j = i + 1; j < 5; j++) {
      const lineGeo = new THREE.BufferGeometry().setFromPoints([satPositions[i], satPositions[j]]);
      ecosystemOrbitGroup.add(
        new THREE.Line(
          lineGeo,
          new THREE.LineBasicMaterial({ color: 0xffb84d, transparent: true, opacity: 0.45 })
        )
      );
    }
  }

  // 6. Floating 2D HTML Telemetry Badges (Origin + Active Hub)
  const makePinBadge = (text, isOrigin = false) => {
    if (!pinsLayer) return null;
    const el = document.createElement("div");
    el.className = `earth-pin-badge${isOrigin ? " is-origin" : ""}`;
    el.textContent = text;
    pinsLayer.appendChild(el);
    return el;
  };
  const originLabelEl = makePinBadge("INDIA · NASHIK HUB", true);
  const activeLabelEl = makePinBadge("DUBAI / JEBEL ALI");

  // Rotation & Cursor-Driven State
  const initialFocus = focusRotationForLatLon(INDIA_ORIGIN.lat, INDIA_ORIGIN.lon);
  let baseRotY = initialFocus.y - 0.16;
  let baseRotX = initialFocus.x;
  let targetRotY = baseRotY;
  let targetRotX = baseRotX;

  let cursorOffsetY = 0;
  let cursorOffsetX = 0;
  let targetCursorY = 0;
  let targetCursorX = 0;

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let velY = 0;
  let velX = 0;
  let scrollYawOffset = 0;

  let activeRegion = "all";
  let activeHub = GLOBAL_CORRIDORS[0];
  let activeLens = "corridors";
  let isHoveringStage = false;

  const updateHighlightState = () => {
    hubObjects.forEach((obj) => {
      const matchesRegion = activeRegion === "all" || obj.hub.region === activeRegion;
      const isSelected = activeHub && obj.hub.id === activeHub.id;
      obj.arcMat.opacity = isSelected ? 0.95 : matchesRegion ? 0.44 : 0.08;
      obj.markerMat.color.setHex(isSelected ? 0xffb84d : matchesRegion ? 0x00e5ff : 0x264466);
      const s = isSelected ? 1.65 : matchesRegion ? 1.0 : 0.65;
      obj.marker.scale.setScalar(s);
    });
    if (activeLabelEl && activeHub) {
      activeLabelEl.textContent = `${activeHub.name.toUpperCase()}`;
    }
  };
  updateHighlightState();

  // CURSOR INTERACTION: Move mouse on Earth diagram -> instant smooth 3D rotation!
  const heroEl = document.getElementById("hero");
  const handlePointerMove = (e) => {
    const rect = stage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const nx = THREE.MathUtils.clamp((e.clientX - cx) / (rect.width * 0.55), -1.25, 1.25);
    const ny = THREE.MathUtils.clamp((e.clientY - cy) / (rect.height * 0.55), -1.25, 1.25);

    if (isDragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.006;
      targetRotY += velY;
      targetRotX = THREE.MathUtils.clamp(targetRotX + velX, -0.95, 0.95);
    } else {
      // Responsive cursor-following tilt & yaw even without clicking!
      const weight = isHoveringStage ? 1.15 : 0.36;
      targetCursorY = nx * weight;
      targetCursorX = ny * (weight * 0.58);
    }
  };

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  stage.addEventListener("pointerenter", () => {
    isHoveringStage = true;
  });
  stage.addEventListener("pointerleave", () => {
    isHoveringStage = false;
    targetCursorY = 0;
    targetCursorX = 0;
  });

  stage.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
  });
  window.addEventListener("pointerup", () => {
    isDragging = false;
  });

  // Raycasting Click on Globe Port Markers
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let clickStartPos = { x: 0, y: 0 };

  stage.addEventListener("pointerdown", (e) => {
    clickStartPos = { x: e.clientX, y: e.clientY };
  });

  stage.addEventListener("click", (e) => {
    if (Math.hypot(e.clientX - clickStartPos.x, e.clientY - clickStartPos.y) > 8) return;
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(pickTargets, false);
    if (hits.length > 0) {
      const pickedHub = hits[0].object.userData.hub;
      api.selectHub(pickedHub);
    }
  });

  // Project 3D Surface Position -> GPU Transform Overlay Label (zero layout thrash)
  const scratchProj = new THREE.Vector3();
  const scratchNorm = new THREE.Vector3();
  const camDirNorm = camera.position.clone().normalize();

  const updateProjectedBadge = (worldVec, el) => {
    if (!el) return;
    scratchNorm.copy(worldVec).normalize();
    const facing = scratchNorm.dot(camDirNorm);

    if (facing < 0.14) {
      el.style.opacity = "0";
      return;
    }
    scratchProj.copy(worldVec).project(camera);
    const x = (scratchProj.x * 0.5 + 0.5) * stageSize;
    const y = (-scratchProj.y * 0.5 + 0.5) * stageSize;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -135%)`;
    el.style.opacity = Math.min(1, (facing - 0.14) * 2.5).toFixed(2);
  };

  // Visibility-gated Clock Loop (pauses completely when Hero scrolls out of view!)
  const clock = new THREE.Clock();
  let heroVisible = true;
  let rafId = 0;

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible && !rafId) {
          clock.getDelta();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 }
    ).observe(stage);
  }

  const animate = () => {
    if (!heroVisible) {
      rafId = 0;
      return;
    }

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    if (!isDragging && !isHoveringStage) {
      targetRotY += dt * 0.11;
    }
    if (!isDragging && (Math.abs(velY) > 0.0001 || Math.abs(velX) > 0.0001)) {
      targetRotY += velY;
      targetRotX = THREE.MathUtils.clamp(targetRotX + velX, -0.95, 0.95);
      velY *= 0.91;
      velX *= 0.91;
    }

    baseRotY += (targetRotY - baseRotY) * 0.14;
    baseRotX += (targetRotX - baseRotX) * 0.14;
    cursorOffsetY += (targetCursorY - cursorOffsetY) * 0.22;
    cursorOffsetX += (targetCursorX - cursorOffsetX) * 0.22;

    globeGroup.rotation.y = baseRotY + cursorOffsetY + scrollYawOffset;
    globeGroup.rotation.x = THREE.MathUtils.clamp(baseRotX + cursorOffsetX, -1.0, 1.0);

    const ringScale = 1 + Math.sin(elapsed * 3.2) * 0.25;
    originRing.scale.setScalar(ringScale);

    packets.forEach((p) => {
      const speedMult = activeLens === "maritime" ? 1.6 : 1.0;
      p.t = (p.t + dt * p.speed * speedMult) % 1;
      p.mesh.position.copy(p.curve.getPoint(p.t));
      p.mesh.visible = activeRegion === "all" || p.hub.region === activeRegion;
    });

    if (ecosystemOrbitGroup.visible) {
      ecosystemOrbitGroup.rotation.y += dt * 0.35;
      ecosystemOrbitGroup.rotation.z = Math.sin(elapsed * 0.6) * 0.12;
    }

    renderer.render(scene, camera);

    globeGroup.updateMatrixWorld();
    const originWorld = originPos.clone().applyMatrix4(globeGroup.matrixWorld);
    updateProjectedBadge(originWorld, originLabelEl);

    if (activeHub) {
      const activeObj = hubObjects.find((h) => h.hub.id === activeHub.id);
      if (activeObj) {
        const destWorld = activeObj.destPos.clone().applyMatrix4(globeGroup.matrixWorld);
        updateProjectedBadge(destWorld, activeLabelEl);
      }
    }

    rafId = requestAnimationFrame(animate);
  };
  rafId = requestAnimationFrame(animate);

  const api = {
    setRegion(region) {
      activeRegion = region;
      if (region !== "all") {
        const match = GLOBAL_CORRIDORS.find((c) => c.region === region);
        if (match) {
          api.selectHub(match, false);
        }
      }
      updateHighlightState();
    },
    selectHub(hub, emit = true) {
      activeHub = hub;
      const focus = focusRotationForLatLon((hub.lat + INDIA_ORIGIN.lat) * 0.45, (hub.lon + INDIA_ORIGIN.lon) * 0.5);
      const goal = hub.region === "americas" ? focusRotationForLatLon(hub.lat, hub.lon) : focus;
      // Rotate via shortest angular path around Y
      const deltaY = Math.atan2(Math.sin(goal.y - targetRotY), Math.cos(goal.y - targetRotY));
      targetRotY += deltaY;
      targetRotX = goal.x;
      updateHighlightState();
      if (emit && onHubSelect) onHubSelect(hub);
    },
    setLens(mode) {
      activeLens = mode;
      ecosystemOrbitGroup.visible = mode === "ecosystem";
      corridorsGroup.visible = mode !== "ecosystem" || true;
      if (mode === "ecosystem") {
        camera.position.z = 5.55;
      } else {
        camera.position.z = 5.15;
      }
    },
    setScrollYaw(offset) {
      scrollYawOffset = offset;
    },
    resetToIndia() {
      const f = focusRotationForLatLon(INDIA_ORIGIN.lat, INDIA_ORIGIN.lon);
      targetRotY = f.y - 0.16;
      targetRotX = f.x;
    }
  };

  void heroEl;
  return api;
}
