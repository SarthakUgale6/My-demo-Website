/* ==========================================================================
   CURSOR-REACTIVE 3D STAKEHOLDER POLYHEDRON (Visibility-Gated for 60fps)
   ========================================================================== */

export function initStakeholderPolyhedron() {
  const canvas = document.getElementById("polyhedron-canvas");
  const container = document.getElementById("ecosystem");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const size = 210;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const nodes = [
    { id: "leaders", label: "01", color: "#ff7a18", x: 0, y: -64, z: 18 },
    { id: "interns", label: "02", color: "#00e5ff", x: 62, y: -18, z: -28 },
    { id: "partners", label: "03", color: "#10b981", x: 38, y: 54, z: 32 },
    { id: "members", label: "04", color: "#ffb84d", x: -42, y: 52, z: -26 },
    { id: "collaborators", label: "05", color: "#7c8cff", x: -60, y: -20, z: 24 }
  ];

  let activeIdx = 0;
  let rotY = 0;
  let rotX = 0.25;
  let targetTiltX = 0.25;
  let targetTiltY = 0;
  let visible = false;
  let rafId = 0;

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetTiltY = nx * 1.1;
    targetTiltX = ny * 0.8;
  });

  canvas.addEventListener("pointerleave", () => {
    targetTiltX = 0.25;
    targetTiltY = 0;
  });

  const project = (pt, rx, ry) => {
    const x1 = pt.x * Math.cos(ry) - pt.z * Math.sin(ry);
    const z1 = pt.x * Math.sin(ry) + pt.z * Math.cos(ry);
    const y2 = pt.y * Math.cos(rx) - z1 * Math.sin(rx);
    const z2 = pt.y * Math.sin(rx) + z1 * Math.cos(rx);
    const scale = 240 / (240 + z2);
    return {
      x: size / 2 + x1 * scale,
      y: size / 2 + y2 * scale,
      z: z2,
      scale
    };
  };

  const render = () => {
    if (!visible) {
      rafId = 0;
      return;
    }

    ctx.clearRect(0, 0, size, size);
    rotY += 0.012 + (targetTiltY - rotY * 0.05) * 0.018;
    rotX += (targetTiltX - rotX) * 0.1;

    const projected = nodes.map((n, idx) => ({
      ...n,
      idx,
      ...project(n, rotX, rotY)
    }));

    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const a = projected[i];
        const b = projected[j];
        const isLit = i === activeIdx || j === activeIdx;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isLit ? "rgba(255, 184, 77, 0.72)" : "rgba(0, 229, 255, 0.22)";
        ctx.lineWidth = isLit ? 1.8 : 0.9;
        ctx.stroke();
      }
    }

    projected.sort((a, b) => b.z - a.z);

    projected.forEach((p) => {
      const isAct = p.idx === activeIdx;
      const r = (isAct ? 14 : 9.5) * p.scale;

      if (isAct) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r + 6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 122, 24, 0.22)";
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      ctx.fillStyle = "#050914";
      ctx.font = "700 8px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.label, p.x, p.y);
    });

    rafId = requestAnimationFrame(render);
  };

  if ("IntersectionObserver" in window && container) {
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !rafId) rafId = requestAnimationFrame(render);
      },
      { threshold: 0.05 }
    ).observe(container);
  } else {
    visible = true;
    rafId = requestAnimationFrame(render);
  }

  return {
    setActive(index) {
      activeIdx = index;
    }
  };
}
