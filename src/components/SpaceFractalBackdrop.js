import React, { useEffect, useRef } from 'react';

export const FRACTAL_MODES = [
  { id: 'apollonian', label: 'Apollonian' },
  { id: 'julia', label: 'Julia' },
  { id: 'attractor', label: 'Lorenz' },
  { id: 'harmonic', label: 'Harmonic' },
];

// Generate a recursive Apollonian Gasket via Complex Descartes' Circle Theorem
function generateApollonianGasket(maxDepth = 5) {
  const circles = [];

  const cAdd = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const cSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cMul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const cScale = (a, s) => [a[0] * s, a[1] * s];
  const cSqrt = (a) => {
    const r = Math.hypot(a[0], a[1]);
    const theta = Math.atan2(a[1], a[0]) * 0.5;
    const sr = Math.sqrt(r);
    return [sr * Math.cos(theta), sr * Math.sin(theta)];
  };

  const c0 = { k: -1, x: 0, y: 0, depth: 0 };
  const rInner = 1 / (1 + 2 / Math.sqrt(3));
  const kInner = 1 / rInner;
  const dist = 1 - rInner;

  const initInners = [0, 1, 2].map((i) => {
    const ang = (i * 2 * Math.PI) / 3 - Math.PI / 2;
    return {
      k: kInner,
      x: dist * Math.cos(ang),
      y: dist * Math.sin(ang),
      depth: 1,
    };
  });

  circles.push({ ...c0, r: 1 }, ...initInners.map((c) => ({ ...c, r: 1 / c.k })));

  const solveFourth = (ca, cb, cc, existing, depth) => {
    if (depth > maxDepth) return;
    const kSum = ca.k + cb.k + cc.k;
    const disc = ca.k * cb.k + cb.k * cc.k + cc.k * ca.k;
    if (disc < 0) return;
    const k4 = kSum + 2 * Math.sqrt(disc);
    if (k4 > 150 || k4 <= 0) return;

    const za = cScale([ca.x, ca.y], ca.k);
    const zb = cScale([cb.x, cb.y], cb.k);
    const zc = cScale([cc.x, cc.y], cc.k);

    const sumZ = cAdd(cAdd(za, zb), zc);
    const prodSum = cAdd(cAdd(cMul(za, zb), cMul(zb, zc)), cMul(zc, za));
    const rootTerm = cScale(cSqrt(prodSum), 2);

    const cand1 = cScale(cAdd(sumZ, rootTerm), 1 / k4);
    const cand2 = cScale(cSub(sumZ, rootTerm), 1 / k4);

    const errOf = (pt) => {
      const check = (ci) => {
        const d = Math.hypot(pt[0] - ci.x, pt[1] - ci.y);
        const expected = ci.k < 0 ? Math.abs(1 / ci.k) - 1 / k4 : 1 / ci.k + 1 / k4;
        return Math.abs(d - expected);
      };
      return check(ca) + check(cb) + check(cc);
    };

    const d1 = existing ? Math.hypot(cand1[0] - existing.x, cand1[1] - existing.y) : 999;
    const d2 = existing ? Math.hypot(cand2[0] - existing.x, cand2[1] - existing.y) : 999;
    const e1 = errOf(cand1);
    const e2 = errOf(cand2);

    let chosen;
    if (e1 < 0.015 && e2 < 0.015) {
      chosen = d1 > d2 ? cand1 : cand2;
    } else {
      chosen = e1 < e2 ? cand1 : cand2;
    }

    const c4 = { k: k4, x: chosen[0], y: chosen[1], r: 1 / k4, depth };
    if (Math.hypot(c4.x, c4.y) + c4.r > 1.02) return;
    circles.push(c4);

    solveFourth(ca, cb, c4, cc, depth + 1);
    solveFourth(cb, cc, c4, ca, depth + 1);
    solveFourth(ca, cc, c4, cb, depth + 1);
  };

  const [c1, c2, c3] = initInners;
  solveFourth(c1, c2, c3, c0, 2);
  solveFourth(c0, c1, c2, c3, 2);
  solveFourth(c0, c2, c3, c1, 2);
  solveFourth(c0, c1, c3, c2, 2);

  return circles;
}

// Cohesive celestial palette for RK4 Lorenz chaotic strands (Champagne Gold, Starlight Silver, Celestial Ice)
function generateLorenzStrands() {
  const sigma = 10;
  const rho = 28;
  const beta = 8 / 3;
  const dt = 0.006;

  const seeds = [
    { x: 0.1, y: 0.0, z: 0.0, color: [229, 184, 105], alpha: 0.42 },    // Champagne Gold
    { x: -0.11, y: 0.07, z: 0.04, color: [226, 232, 240], alpha: 0.30 }, // Starlight Silver
    { x: 0.05, y: -0.09, z: 0.08, color: [147, 184, 238], alpha: 0.34 }, // Celestial Ice
  ];

  const deriv = (x, y, z) => [sigma * (y - x), x * (rho - z) - y, x * y - beta * z];

  return seeds.map((seed) => {
    let { x, y, z } = seed;
    for (let i = 0; i < 450; i++) {
      const [dx, dy, dz] = deriv(x, y, z);
      x += dx * dt;
      y += dy * dt;
      z += dz * dt;
    }
    const pts = [];
    for (let i = 0; i < 1250; i++) {
      const [k1x, k1y, k1z] = deriv(x, y, z);
      const [k2x, k2y, k2z] = deriv(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y, z + 0.5 * dt * k1z);
      const [k3x, k3y, k3z] = deriv(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y, z + 0.5 * dt * k2z);
      const [k4x, k4y, k4z] = deriv(x + dt * k3x, y + dt * k3y, z + dt * k3z);
      x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
      y += (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
      z += (dt / 6) * (k1z + 2 * k2z + 2 * k3z + k4z);
      pts.push([x, y, z - 25]);
    }
    return { pts, color: seed.color, alpha: seed.alpha };
  });
}

const SpaceFractalBackdrop = ({ mode = 'apollonian' }) => {
  const spaceCanvasRef = useRef(null);
  const fractalCanvasRef = useRef(null);
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const spaceCanvas = spaceCanvasRef.current;
    const fractalCanvas = fractalCanvasRef.current;
    if (!spaceCanvas || !fractalCanvas) return;

    const sCtx = spaceCanvas.getContext('2d');
    const fCtx = fractalCanvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // High-resolution Julia Set offscreen buffer with cohesive celestial LUT
    const juliaBuf = document.createElement('canvas');
    const jW = 460;
    const jH = 460;
    juliaBuf.width = jW;
    juliaBuf.height = jH;
    const jCtx = juliaBuf.getContext('2d');
    const jImg = jCtx.createImageData(jW, jH);

    const apollonianCircles = generateApollonianGasket(5);
    const lorenzStrands = generateLorenzStrands();

    // Realistic restrained astronomical starlight tints (no neon Skittles)
    const spectralColors = [
      '241, 245, 249', // Pure starlight white
      '214, 228, 252', // Sirius ice-white
      '248, 232, 202', // Warm champagne star
      '186, 208, 242', // Distant B-type blue-silver
    ];

    const createStars = (w, h) => {
      const count = Math.min(580, Math.floor((w * h) / 2900));
      const arr = [];
      let seed = 271828;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < count; i++) {
        const depth = rand();
        const isBand = i % 3 === 0;
        let sx = rand() * w;
        let sy = rand() * h;
        if (isBand) {
          const tBand = rand();
          const spread = (rand() - 0.5 + (rand() - 0.5)) * h * 0.26;
          sx = tBand * w;
          sy = ((h * (0.12 + 0.70 * (1 - tBand)) + spread) % h + h) % h;
        }
        const isBright = rand() > 0.955;
        arr.push({
          x: sx,
          y: sy,
          r: isBright ? 1.05 + rand() * 0.65 : 0.28 + depth * 0.68,
          baseAlpha: isBright ? 0.72 + rand() * 0.24 : 0.14 + depth * 0.48,
          twinkleSpeed: 0.45 + rand() * 1.8,
          phase: rand() * Math.PI * 2,
          depth: 0.12 + depth * 0.88,
          rgb: spectralColors[Math.floor(rand() * spectralColors.length)],
          cross: isBright && rand() > 0.55,
        });
      }
      return arr;
    };

    let stars = [];
    let pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = window.scrollY || 0;
    let meteor = null;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      spaceCanvas.width = Math.floor(width * dpr);
      spaceCanvas.height = Math.floor(height * dpr);
      spaceCanvas.style.width = `${width}px`;
      spaceCanvas.style.height = `${height}px`;
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fractalCanvas.width = Math.floor(width * dpr);
      fractalCanvas.height = Math.floor(height * dpr);
      fractalCanvas.style.width = `${width}px`;
      fractalCanvas.style.height = `${height}px`;
      fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = createStars(width, height);
    };

    resize();

    const onMove = (e) => {
      pointer.tx = (e.clientX / width - 0.5) * 2;
      pointer.ty = (e.clientY / height - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let lastJuliaUpdate = -999;

    // Cohesive celestial gold + starlight silver Julia renderer (zero neon purple/pink)
    const updateJuliaBuffer = (t) => {
      const angle = t * 0.18 + pointer.x * 0.3;
      const cx = -0.745 + 0.038 * Math.cos(angle);
      const cy = 0.186 + 0.038 * Math.sin(angle * 0.85) + pointer.y * 0.02;
      const maxIter = 60;
      const data = jImg.data;
      const scale = 2.65;

      let idx = 0;
      for (let py = 0; py < jH; py++) {
        const zy0 = ((py / jH) - 0.5) * scale;
        for (let px = 0; px < jW; px++) {
          const rx = (px / jW) - 0.5;
          const ry = (py / jH) - 0.5;
          // Circular aperture mask so edges feather invisibly into space
          const radDist = Math.hypot(rx, ry) * 2;
          if (radDist > 1.0) {
            data[idx] = 0;
            data[idx + 1] = 0;
            data[idx + 2] = 0;
            data[idx + 3] = 0;
            idx += 4;
            continue;
          }
          const edgeFade = Math.pow(Math.max(0, 1 - Math.pow(radDist, 3.2)), 1.5);

          let zx = rx * scale;
          let zy = zy0;
          let iter = 0;
          let zx2 = zx * zx;
          let zy2 = zy * zy;
          let minTrap = 999;

          while (zx2 + zy2 <= 16.0 && iter < maxIter) {
            zy = 2 * zx * zy + cy;
            zx = zx2 - zy2 + cx;
            zx2 = zx * zx;
            zy2 = zy * zy;
            const trap = Math.abs(Math.hypot(zx, zy) - 0.72);
            if (trap < minTrap) minTrap = trap;
            iter++;
          }

          if (iter < maxIter && iter > 3) {
            const logZn = Math.log(zx2 + zy2) * 0.5;
            const nu = Math.log(logZn / Math.LN2) / Math.LN2;
            const smooth = iter + 1 - nu;
            const norm = Math.min(1, smooth / maxIter);

            // Fine equipotential contour filaments
            const ridge = Math.pow(0.5 + 0.5 * Math.sin(smooth * 1.45), 6);
            const trapGlow = Math.exp(-minTrap * 16) * 0.5;

            // Interpolate from cool celestial ice-silver (outer) -> warm champagne gold (core)
            const goldMix = Math.pow(norm, 1.25);
            const r = Math.floor(138 * (1 - goldMix) + 232 * goldMix + 24 * ridge);
            const g = Math.floor(172 * (1 - goldMix) + 190 * goldMix + 22 * ridge);
            const b = Math.floor(228 * (1 - goldMix) + 118 * goldMix + 18 * ridge);

            const lum = Math.max(0, norm - 0.06) * 0.85 + ridge * 0.38 + trapGlow * 0.25;
            const alpha = Math.floor(Math.min(220, lum * 225 * edgeFade));

            data[idx] = Math.min(255, r);
            data[idx + 1] = Math.min(255, g);
            data[idx + 2] = Math.min(255, b);
            data[idx + 3] = alpha;
          } else if (iter === maxIter) {
            const trapGlow = Math.exp(-minTrap * 20) * edgeFade;
            data[idx] = 229;
            data[idx + 1] = 192;
            data[idx + 2] = 123;
            data[idx + 3] = Math.floor(145 * trapGlow);
          } else {
            data[idx] = 0;
            data[idx + 1] = 0;
            data[idx + 2] = 0;
            data[idx + 3] = 0;
          }
          idx += 4;
        }
      }
      jCtx.putImageData(jImg, 0, 0);
    };

    // Delicate, horology-grade astronomical bezel around the hero fractal
    const drawVernierBezel = (ctx, cx, cy, radius, t) => {
      ctx.save();
      ctx.translate(cx, cy);

      ctx.strokeStyle = 'rgba(226, 232, 240, 0.075)';
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.05, 0, Math.PI * 2);
      ctx.stroke();

      const tickCount = 96;
      ctx.rotate(t * 0.02);
      for (let i = 0; i < tickCount; i++) {
        const ang = (i / tickCount) * Math.PI * 2;
        const major = i % 8 === 0;
        const r0 = radius * (major ? 1.038 : 1.046);
        const r1 = radius * (major ? 1.068 : 1.057);
        ctx.strokeStyle = major
          ? 'rgba(229, 184, 105, 0.28)'
          : 'rgba(226, 232, 240, 0.10)';
        ctx.lineWidth = major ? 0.85 : 0.6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0);
        ctx.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawApollonian = (ctx, cx, cy, radius, t) => {
      drawVernierBezel(ctx, cx, cy, radius, t);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = 'lighter';

      // Subtle warm starlight core luminance
      const glow = ctx.createRadialGradient(0, 0, radius * 0.04, 0, 0, radius * 1.02);
      glow.addColorStop(0, 'rgba(229, 184, 105, 0.065)');
      glow.addColorStop(0.6, 'rgba(147, 184, 238, 0.035)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.02, 0, Math.PI * 2);
      ctx.fill();

      const rot = t * 0.055 + pointer.x * 0.15;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);

      for (let i = 0; i < apollonianCircles.length; i++) {
        const c = apollonianCircles[i];
        const rx = (c.x * cosR - c.y * sinR) * radius;
        const ry = (c.x * sinR + c.y * cosR) * radius;
        const rr = c.r * radius;
        if (rr < 0.7) continue;

        const pulse = 0.84 + 0.16 * Math.sin(t * 0.9 + c.depth * 0.9 + i * 0.05);
        if (c.depth === 0) {
          ctx.strokeStyle = `rgba(226, 232, 240, ${0.26 * pulse})`;
          ctx.lineWidth = 1.0;
        } else if (c.depth === 1) {
          ctx.strokeStyle = `rgba(229, 184, 105, ${0.44 * pulse})`;
          ctx.lineWidth = 0.95;
        } else if (c.depth === 2) {
          ctx.strokeStyle = `rgba(226, 232, 240, ${0.30 * pulse})`;
          ctx.lineWidth = 0.8;
        } else if (c.depth === 3) {
          ctx.strokeStyle = `rgba(165, 196, 238, ${0.28 * pulse})`;
          ctx.lineWidth = 0.68;
        } else {
          ctx.strokeStyle = `rgba(229, 184, 105, ${0.22 * pulse})`;
          ctx.lineWidth = 0.55;
        }

        ctx.beginPath();
        ctx.arc(rx, ry, rr, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Fine champagne-gold logarithmic spiral
      ctx.strokeStyle = 'rgba(229, 184, 105, 0.22)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      const phi = (1 + Math.sqrt(5)) / 2;
      const b = Math.log(phi) / (Math.PI / 2);
      for (let s = 0; s <= 220; s++) {
        const theta = (s / 220) * Math.PI * 5.5 - t * 0.18;
        const sr = radius * 0.98 * Math.exp(b * (theta + t * 0.18 - Math.PI * 5.5));
        const sx = sr * Math.cos(theta);
        const sy = sr * Math.sin(theta);
        if (s === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      ctx.restore();
    };

    const drawJulia = (ctx, cx, cy, radius, t) => {
      if (t - lastJuliaUpdate > 0.05) {
        updateJuliaBuffer(t);
        lastJuliaUpdate = t;
      }
      drawVernierBezel(ctx, cx, cy, radius, t);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.03);
      ctx.globalCompositeOperation = 'lighter';
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(juliaBuf, -radius * 1.04, -radius * 1.04, radius * 2.08, radius * 2.08);
      ctx.restore();
    };

    const drawAttractor = (ctx, cx, cy, radius, t) => {
      drawVernierBezel(ctx, cx, cy, radius, t);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = 'lighter';

      const yaw = t * 0.20 + pointer.x * 0.4;
      const pitch = 0.42 + Math.sin(t * 0.11) * 0.15 + pointer.y * 0.22;
      const cyaw = Math.cos(yaw);
      const syaw = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const scale = radius * 0.035;

      lorenzStrands.forEach((strand, sIdx) => {
        const { pts, color, alpha } = strand;
        const [cr, cg, cb] = color;
        ctx.lineWidth = 0.95;
        ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha})`;
        ctx.beginPath();

        let headX = 0;
        let headY = 0;
        const headIdx = Math.floor(((t * 125 + sIdx * 340) % (pts.length - 1)));

        for (let i = 0; i < pts.length; i++) {
          const [x, y, z] = pts[i];
          const x1 = x * cyaw - z * syaw;
          const z1 = x * syaw + z * cyaw;
          const y2 = y * cp - z1 * sp;
          const z2 = y * sp + z1 * cp;
          const persp = 92 / (92 + z2);
          const px = x1 * scale * persp;
          const py = y2 * scale * persp;

          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);

          if (i === headIdx) {
            headX = px;
            headY = py;
          }
        }
        ctx.stroke();

        const headGlow = ctx.createRadialGradient(headX, headY, 0, headX, headY, 8);
        headGlow.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        headGlow.addColorStop(0.4, `rgba(${cr}, ${cg}, ${cb}, 0.65)`);
        headGlow.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(headX, headY, 8, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    };

    const drawHarmonic = (ctx, cx, cy, radius, t) => {
      drawVernierBezel(ctx, cx, cy, radius, t);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = 'lighter';

      const n = 6;
      const d = 71 + Math.sin(t * 0.065 + pointer.x * 0.25) * 0.55;

      // Fine silver-ice modular web
      ctx.strokeStyle = 'rgba(186, 210, 244, 0.22)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const k = i * d * (Math.PI / 180);
        const r = radius * 0.94 * Math.sin(n * k);
        const x = r * Math.cos(k + t * 0.04);
        const y = r * Math.sin(k + t * 0.04);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Champagne-gold harmonic rose envelope
      ctx.strokeStyle = 'rgba(229, 184, 105, 0.46)';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const rad = (i * Math.PI) / 180;
        const r = radius * 0.94 * Math.sin(n * rad);
        const x = r * Math.cos(rad + t * 0.04);
        const y = r * Math.sin(rad + t * 0.04);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Inner starlight hypotrochoid core
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.28)';
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      const R = radius * 0.46;
      const rr = radius * 0.18;
      const dist = radius * 0.30;
      for (let s = 0; s <= 320; s++) {
        const th = (s / 320) * Math.PI * 14 - t * 0.14;
        const hx = (R - rr) * Math.cos(th) + dist * Math.cos(((R - rr) / rr) * th);
        const hy = (R - rr) * Math.sin(th) - dist * Math.sin(((R - rr) / rr) * th);
        if (s === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.stroke();

      ctx.restore();
    };

    let rafId = null;
    const startTime = performance.now();

    const render = (now) => {
      const t = (now - startTime) * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      // 1. Deep Photographic Space Void (restrained, zero neon blobs)
      sCtx.fillStyle = '#040509';
      sCtx.fillRect(0, 0, width, height);

      // Subtle diagonal galactic starlight dust band
      sCtx.save();
      sCtx.translate(width * 0.52, height * 0.44);
      sCtx.rotate(-0.46);
      const mwGrad = sCtx.createRadialGradient(0, 0, 10, 0, 0, Math.max(width, height) * 0.7);
      mwGrad.addColorStop(0, 'rgba(30, 44, 82, 0.19)');
      mwGrad.addColorStop(0.45, 'rgba(18, 28, 56, 0.10)');
      mwGrad.addColorStop(1, 'rgba(4, 5, 9, 0)');
      sCtx.scale(1.85, 0.38);
      sCtx.fillStyle = mwGrad;
      sCtx.beginPath();
      sCtx.arc(0, 0, Math.max(width, height) * 0.7, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.restore();

      // Gentle optical glow behind the fractal horizon
      const horizonGlow = sCtx.createRadialGradient(
        width * 0.72 - pointer.x * 16,
        280 - pointer.y * 14,
        10,
        width * 0.72,
        280,
        Math.max(width, height) * 0.48
      );
      horizonGlow.addColorStop(0, 'rgba(26, 38, 72, 0.24)');
      horizonGlow.addColorStop(0.5, 'rgba(14, 21, 42, 0.10)');
      horizonGlow.addColorStop(1, 'rgba(4, 5, 9, 0)');
      sCtx.fillStyle = horizonGlow;
      sCtx.fillRect(0, 0, width, height);

      // Pinpoint starfield
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const px = (st.x - pointer.x * 14 * st.depth + width) % width;
        const py = (st.y - scrollY * 0.07 * st.depth - pointer.y * 10 * st.depth + height * 100) % height;
        const tw = 0.72 + 0.28 * Math.sin(t * st.twinkleSpeed + st.phase);
        const alpha = st.baseAlpha * tw;

        sCtx.fillStyle = `rgba(${st.rgb}, ${alpha.toFixed(3)})`;
        sCtx.beginPath();
        sCtx.arc(px, py, st.r, 0, Math.PI * 2);
        sCtx.fill();

        if (st.cross) {
          sCtx.strokeStyle = `rgba(${st.rgb}, ${(alpha * 0.32).toFixed(3)})`;
          sCtx.lineWidth = 0.5;
          const arm = st.r * 3.8;
          sCtx.beginPath();
          sCtx.moveTo(px - arm, py);
          sCtx.lineTo(px + arm, py);
          sCtx.moveTo(px, py - arm);
          sCtx.lineTo(px, py + arm);
          sCtx.stroke();
        }
      }

      // Rare faint shooting star
      if (!meteor && Math.random() < 0.0018) {
        meteor = {
          x: Math.random() * width * 0.75 + width * 0.15,
          y: Math.random() * height * 0.3,
          vx: -7 - Math.random() * 3.5,
          vy: 3.2 + Math.random() * 2,
          life: 0,
          maxLife: 44,
        };
      }
      if (meteor) {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life++;
        const p = 1 - meteor.life / meteor.maxLife;
        const grad = sCtx.createLinearGradient(
          meteor.x,
          meteor.y,
          meteor.x - meteor.vx * 8,
          meteor.y - meteor.vy * 8
        );
        grad.addColorStop(0, `rgba(248, 242, 228, ${0.75 * p})`);
        grad.addColorStop(1, 'rgba(248, 242, 228, 0)');
        sCtx.strokeStyle = grad;
        sCtx.lineWidth = 1.0;
        sCtx.beginPath();
        sCtx.moveTo(meteor.x, meteor.y);
        sCtx.lineTo(meteor.x - meteor.vx * 8, meteor.y - meteor.vy * 8);
        sCtx.stroke();
        if (meteor.life >= meteor.maxLife) meteor = null;
      }

      // 2. Foreground Hero Fractal Stage
      fCtx.clearRect(0, 0, width, height);

      const mainRadius = width > 900 ? Math.min(210, width * 0.175) : Math.min(155, width * 0.34);
      const mainCx = width > 900 ? width * 0.5 + Math.min(width * 0.24, 285) : width * 0.5;
      const mainCy = width > 900 ? 268 - scrollY * 0.26 : 215 - scrollY * 0.20;

      const currentMode = modeRef.current;
      if (mainCy + mainRadius * 1.25 > 0) {
        if (currentMode === 'julia') {
          drawJulia(fCtx, mainCx, mainCy, mainRadius, t);
        } else if (currentMode === 'attractor') {
          drawAttractor(fCtx, mainCx, mainCy, mainRadius, t);
        } else if (currentMode === 'harmonic') {
          drawHarmonic(fCtx, mainCx, mainCy, mainRadius, t);
        } else {
          drawApollonian(fCtx, mainCx, mainCy, mainRadius, t);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="cosmic-stage" aria-hidden="true">
      <canvas ref={spaceCanvasRef} className="deep-space-canvas" />
      <canvas ref={fractalCanvasRef} className="fractal-field-canvas" />
    </div>
  );
};

export default SpaceFractalBackdrop;
