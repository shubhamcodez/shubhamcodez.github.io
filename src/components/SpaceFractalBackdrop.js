import React, { useEffect, useRef } from 'react';

export const FRACTAL_MODES = [
  { id: 'apollonian', label: 'Apollonian' },
  { id: 'julia', label: 'Julia' },
  { id: 'attractor', label: 'Lorenz' },
  { id: 'harmonic', label: 'Harmonic' },
];

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// ============================================================================
// High-Precision Retina GLSL Astrophysical Sky Shader
// - Pixel-exact 1px Airy pinpoint stars & diffraction spikes (zero bokeh blur)
// - Viewport-invariant [0..1] landmark anchors with isotropic aspect scaling
// - Embedded radiative-transfer recreations of M31 (Andromeda), M104 (Sombrero),
//   M51 (Whirlpool + NGC 5195), NGC 7293 (Helix), and Carina/Orion Nebulae
// ============================================================================
const FRAG_SRC = `
precision highp float;

uniform vec2 u_res;
uniform float u_dpr;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;

// Background layer opacity (1.0 = original strength, lower = more subtle)
const float NEBULA_OPACITY = 0.5;  // clouds / nebula gas & dust emission
const float GALAXY_OPACITY = 0.5;  // Andromeda & Whirlpool emission

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float gnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
        dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
        dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y
  );
}

const mat2 mRot = mat2(0.80, -0.60, 0.60, 0.80);

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 6; i++) {
    v += a * (0.5 + 0.5 * gnoise(p));
    p = mRot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

float ridged(vec2 p) {
  float sum = 0.0;
  float amp = 0.52;
  float prev = 1.0;
  for (int i = 0; i < 6; i++) {
    float n = 1.0 - abs(gnoise(p));
    n = n * n;
    sum += n * amp * prev;
    prev = clamp(n * 1.45, 0.2, 1.0);
    p = mRot * p * 2.09 + vec2(3.1, 4.7);
    amp *= 0.52;
  }
  return sum;
}

vec3 aces(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Pixel-exact pinpoint stars (dPx is true CSS pixels, never bloated!)
vec3 pixelStarField(vec2 cssPx, float cellPx, float seed, float time, bool spikes) {
  vec2 id = floor(cssPx / cellPx);
  vec2 gv = mod(cssPx, cellPx) - 0.5 * cellPx;
  vec3 acc = vec3(0.0);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offs = vec2(float(x), float(y));
      vec2 cid = id + offs + seed;
      float n = hash21(cid);
      if (n < 0.55) continue;

      vec2 jitter = (vec2(hash21(cid + 1.3), hash21(cid + 7.1)) - 0.5) * (cellPx * 0.82);
      vec2 dPx = gv - offs * cellPx - jitter;
      float r2 = dot(dPx, dPx);

      float mag = pow(fract(n * 19.37), 4.2);
      float twinkle = 0.82 + 0.18 * sin(time * (1.1 + fract(n * 7.3) * 2.4) + n * 50.0);

      // Sub-pixel Airy pinpoint core (~0.9px radius) + tight 2.5px micro-glow
      float core = exp(-r2 * 0.72);
      float halo = exp(-sqrt(r2) * 0.62) * 0.16 * mag;
      float lum = (core * (0.14 + mag * 1.35) + halo) * twinkle;

      // Crisp 1px telescope diffraction needles on bright stars only
      if (spikes && mag > 0.62) {
        float strength = (mag - 0.62) * 1.45;
        float spX = exp(-abs(dPx.y) * 1.35) * exp(-abs(dPx.x) * 0.11);
        float spY = exp(-abs(dPx.x) * 1.35) * exp(-abs(dPx.y) * 0.11);
        lum += (spX + spY) * strength;
      }

      float temp = fract(n * 113.1);
      vec3 sCol = mix(vec3(1.0, 0.83, 0.62), vec3(0.72, 0.86, 1.0), smoothstep(0.18, 0.85, temp));
      sCol = mix(sCol, vec3(1.0), 0.35);
      acc += sCol * lum;
    }
  }
  return acc;
}

// Isotropic landmark coordinates around [0..1] screen anchor (y=1 top, y=0 bottom)
vec2 landmarkDelta(vec2 scr, vec2 anchor, float minRes) {
  return (scr - anchor) * u_res / minRes;
}

// 1. Andromeda Galaxy (M31 + M32 & M110) — Upper-Left Deep Field
void addAndromeda(vec2 scr, vec2 anchor, float rot, vec2 cssPx, float minRes, float time, inout vec3 col) {
  vec2 d0 = landmarkDelta(scr, anchor, minRes);
  float cr = cos(rot), sr = sin(rot);
  vec2 d = vec2(cr * d0.x - sr * d0.y, sr * d0.x + cr * d0.y);
  float c = 0.829, s = 0.559;
  vec2 u = vec2(c * d.x + s * d.y, -s * d.x + c * d.y);
  if (abs(u.x) > 0.52 || abs(u.y) > 0.26) return;

  vec2 diskP = vec2(u.x / 0.21, u.y / (0.21 * 0.26));
  float rGal = length(diskP);
  float rBulge = length(vec2(u.x / 0.072, u.y / 0.038));
  float softEdge = smoothstep(2.35, 0.95, rGal);
  if (softEdge <= 0.001 && rBulge > 2.8) return;

  float bulge = 0.46 * exp(-2.65 * pow(rBulge + 0.012, 0.46)) * smoothstep(2.8, 0.8, rBulge);

  float diskLum = 0.0;
  float armBlue = 0.0;
  float h2Rose = 0.0;
  float dustTau = 0.0;
  float starClusterMask = 0.0;

  if (rGal < 2.35) {
    float th = atan(diskP.y, diskP.x);
    float turb = fbm(diskP * 5.8 + vec2(2.4, 6.1));
    float fine = ridged(diskP * 15.0 + turb * 1.6);
    float micro = ridged(diskP * 32.0 - turb * 2.1);
    float logR = log(rGal + 0.07);

    float spiral = 0.5 + 0.5 * cos(2.0 * (th - 3.1 * logR) + (turb - 0.5) * 2.6);
    float arm = pow(spiral, 2.1) * (0.45 + 0.55 * fine) * (0.7 + 0.45 * micro);
    float ring = exp(-pow((rGal - 0.55) / 0.28, 2.0));
    float expEnv = exp(-rGal * 2.05) * softEdge;

    diskLum = expEnv * (0.11 + 0.22 * arm * (0.35 + 0.65 * ring));
    armBlue = expEnv * arm * ring * (0.18 + 0.20 * fine);
    h2Rose = expEnv * pow(arm * fine, 2.4) * ring * 0.08;
    starClusterMask = expEnv * arm * (0.35 + 0.65 * ring);

    float dustWave = pow(0.5 + 0.5 * cos(2.0 * (th - 3.1 * logR + 0.42) + turb * 3.0), 3.2);
    float nearBias = 0.28 + 0.72 * smoothstep(0.02, -0.028, u.y);
    dustTau = dustWave * nearBias * exp(-pow((rGal - 0.45) / 0.32, 2.0)) * (0.75 + 0.95 * fine) * 2.0 * softEdge;
  }

  float rM32 = length((u - vec2(0.038, -0.022)) / vec2(0.011, 0.010));
  float m32 = 0.34 * exp(-2.8 * pow(rM32 + 0.025, 0.52)) * smoothstep(3.0, 0.8, rM32);

  float rM110 = length((u - vec2(-0.062, 0.042)) / vec2(0.022, 0.013));
  float m110 = 0.14 * exp(-2.3 * pow(rM110 + 0.05, 0.58)) * smoothstep(3.0, 0.8, rM110);

  float ext = exp(-dustTau);
  col *= mix(1.0, ext, smoothstep(1.6, 0.3, rGal));

  // Resolved micro-star associations sparkling inside Andromeda's outer arms
  vec3 resolvedArmStars = pixelStarField(cssPx * 1.35 + 19.0, 14.0, 211.0, time * 0.3, false) * starClusterMask * 0.85;

  float wideHalo = 0.012 * exp(-rGal * 0.85) * smoothstep(2.35, 0.5, rGal);
  float coreTotal = bulge * 0.22 * (0.44 + 0.56 * ext) + (m32 + m110) * 0.22;
  col += GALAXY_OPACITY * (
    wideHalo * vec3(0.72, 0.82, 0.98) +
    coreTotal * vec3(1.02, 0.90, 0.72) +
    diskLum * 0.5 * vec3(0.86, 0.88, 0.92) +
    armBlue * 0.5 * vec3(0.64, 0.80, 1.05) +
    h2Rose * 0.5 * vec3(0.95, 0.76, 0.62) +
    resolvedArmStars * 0.20 * ext);
}

// 2. Whirlpool Galaxy (M51 + interacting NGC 5195) — Lower-Left Deep Field
void addWhirlpool(vec2 scr, vec2 anchor, float rot, vec2 cssPx, float minRes, float time, inout vec3 col) {
  vec2 d0 = landmarkDelta(scr, anchor, minRes);
  float cr = cos(rot), sr = sin(rot);
  vec2 d = vec2(cr * d0.x - sr * d0.y, sr * d0.x + cr * d0.y);
  float c = 0.939, s = -0.342;
  vec2 u = vec2(c * d.x + s * d.y, -s * d.x + c * d.y);
  if (abs(u.x) > 0.30 || abs(u.y) > 0.30) return;

  vec2 gp = vec2(u.x, u.y / 0.84) / 0.092;
  float r = length(gp);
  float softEdge = smoothstep(2.45, 1.05, r);
  if (softEdge <= 0.001) return;

  float th = atan(gp.y, gp.x);
  float turb = fbm(gp * 5.8 + vec2(8.1, 1.4));
  float knots = ridged(gp * 16.0 + turb * 1.5);
  float micro = ridged(gp * 30.0 - turb * 1.8);
  float logR = log(r + 0.06);

  float phase = cos(2.0 * (th - 2.55 * logR) + (turb - 0.5) * 1.5);
  float arm = pow(0.5 + 0.5 * phase, 2.7) * (0.72 + 0.42 * micro);
  float env = exp(-r * 1.92) * softEdge;

  float dustPhase = pow(0.5 + 0.5 * cos(2.0 * (th - 2.55 * logR - 0.28) + turb * 2.0), 4.2);
  float dust = dustPhase * exp(-pow((r - 0.44) / 0.35, 2.0)) * 1.45 * softEdge;
  float ext = exp(-dust);

  float core = 0.44 * exp(-3.0 * pow(r + 0.018, 0.50)) * softEdge;
  float blueArms = env * arm * (0.28 + 0.32 * knots);
  float pinkH2 = env * pow(arm * knots, 2.5) * 0.38;

  float tipAng = 2.55 * log(0.95 + 0.06);
  vec2 compPos = 0.95 * vec2(cos(tipAng), sin(tipAng));
  float rComp = length((gp - compPos) / vec2(0.28, 0.24));
  float comp = 0.36 * exp(-2.5 * pow(rComp + 0.03, 0.54)) * smoothstep(2.8, 0.7, rComp);

  vec3 armStars = pixelStarField(cssPx * 1.4 + 71.0, 15.0, 307.0, time * 0.3, false) * (env * arm) * 0.75;

  float wideHalo = 0.01 * exp(-r * 0.82) * softEdge;
  col = col * mix(1.0, ext, smoothstep(1.4, 0.2, r)) + GALAXY_OPACITY * (
    wideHalo * vec3(0.70, 0.80, 0.96) +
    (core * ext + comp) * 0.22 * vec3(1.02, 0.90, 0.72) +
    blueArms * 0.24 * ext * vec3(0.66, 0.82, 1.06) +
    pinkH2 * 0.10 * vec3(0.96, 0.78, 0.64) +
    armStars * 0.18 * ext);
}

void main() {
  vec2 cssPx = gl_FragCoord.xy / u_dpr;
  vec2 cssRes = u_res / u_dpr;
  float minRes = min(u_res.x, u_res.y);

  // Screen coordinates [0..1] with subtle deep parallax
  vec2 scrBase = gl_FragCoord.xy / u_res;
  vec2 parallax = u_mouse * 0.008;
  vec2 scr = scrBase + parallax;

  // Scrolling moves the camera through an endless field. Layers travel at different
  // speeds so distant gas and galaxies drift slower than the foreground stars.
  float worldPx = u_scroll * 0.55;
  vec2 wscr = vec2(scr.x, scr.y - worldPx / cssRes.y);
  vec2 wAspect = u_res / minRes;

  // 1. Pure pitch-black cosmic void
  vec3 col = vec3(0.0);

  // 2. Continuous Volumetric Emission Nebulae (Carina / Veil / Milky Way stream)
  vec2 np = (wscr - 0.5) * wAspect * 3.4 + vec2(0.3, -0.1);
  vec2 q = vec2(fbm(np), fbm(np + vec2(5.2, 1.3)));
  vec2 r = vec2(fbm(np + 2.0 * q + vec2(1.7, 9.2)), fbm(np + 2.0 * q + vec2(8.3, 2.8)));
  float gas = fbm(np + 2.1 * r);
  float ridges = ridged(np * 1.85 + 1.8 * r);
  float fineFilaments = ridged(np * 4.2 + 2.2 * r);
  float dustRift = ridged(np * 2.1 - 1.5 * q + vec2(4.1, 7.3));

  // Sweeping galactic stream + subtle Orion/Carina & Veil pockets
  // Regions of gas and dust are drawn from low-frequency noise in world space, so new
  // pockets and ribbons keep appearing as the page scrolls.
  vec2 wp = wscr * wAspect;
  float pCarina = smoothstep(0.54, 0.70, fbm(wp * 0.62 + vec2(11.3, 2.1)));
  float pVeil   = smoothstep(0.54, 0.70, fbm(wp * 0.62 + vec2(-4.7, 9.9)));
  float mwBand  = exp(-pow((fbm(wp * 0.45 + vec2(2.2, -6.3)) - 0.5) / 0.04, 2.0)) * 0.35;

  float heroCalm = 1.0 - 0.72 * exp(-length(landmarkDelta(scrBase, vec2(0.32, 0.72), minRes) / vec2(0.26, 0.16)) * 2.5);
  float env = clamp((pCarina * 0.72 + pVeil * 0.62 + mwBand) * heroCalm, 0.0, 1.0);

  float cloudLum = pow(max(0.0, gas - 0.34) * 1.55, 1.85) * env;
  float cliffRidge = pow(max(0.0, ridges - 0.28) * 1.50, 2.2) * (0.65 + 0.55 * fineFilaments) * env;

  // Cohesive broadband celestial palette (silver-slate O-III + warm champagne starlight dust, zero clashing hot-pink)
  vec3 o3 = vec3(0.18, 0.32, 0.56);
  vec3 ha = vec3(0.36, 0.28, 0.38);
  vec3 s2Gold = vec3(0.68, 0.54, 0.38);

  float warmZone = smoothstep(0.30, 0.72, r.y + pCarina * 0.22 - pVeil * 0.18);
  vec3 nebEmission =
    cloudLum * mix(o3, ha, warmZone) * 0.06 +
    cliffRidge * mix(vec3(0.42, 0.60, 0.86), s2Gold, warmZone * 0.72) * 0.07;

  float pillarDust = pow(max(0.0, dustRift - 0.42) * 1.85, 2.1) * (pCarina * 0.75 + pVeil * 0.70 + mwBand * 0.55);
  float dustTrans = exp(-pillarDust * 2.8);

  // 3. Dense pinpoint background starbed (attenuated behind dark dust lanes!)
  vec2 deepShift = u_mouse * 6.0;
  vec3 bgStars =
    pixelStarField(cssPx + deepShift * 0.6 - vec2(0.0, u_scroll * 0.25), 42.0, 11.7, u_time * 0.5, false) * 0.42 +
    pixelStarField(cssPx + deepShift - vec2(0.0, u_scroll * 0.40), 74.0, 39.3, u_time * 0.7, false) * 0.64;

  col += bgStars * dustTrans + NEBULA_OPACITY * nebEmission * (0.30 + 0.70 * dustTrans);

  // 4. Galaxies placed one per world cell, so a fresh one drifts in as you scroll
  vec2 wCss = cssPx - vec2(0.0, worldPx) + u_mouse * 3.0;
  const float CELL = 0.95;
  float cellIdx = floor(wscr.y / CELL);
  for (int k = -1; k <= 1; k++) {
    float cid = cellIdx + float(k);
    float h1 = hash21(vec2(cid, 3.7));
    float h2 = hash21(vec2(cid, 9.1));
    float h3 = hash21(vec2(cid, 15.3));
    float h4 = hash21(vec2(cid, 21.9));
    vec2 anchor = vec2(0.10 + 0.80 * h2, (cid + 0.25 + 0.50 * h3) * CELL);
    float rot = (h4 - 0.5) * 1.3;
    if (h1 < 0.40) {
      addAndromeda(wscr, anchor, rot, wCss, minRes, u_time, col);
    } else if (h1 < 0.80) {
      addWhirlpool(wscr, anchor, rot, wCss, minRes, u_time, col);
    }
  }

  // 5. Crisp foreground stars with telescope diffraction spikes
  vec2 fgShift = u_mouse * 13.0 - vec2(0.0, u_scroll * 0.95);
  col += pixelStarField(cssPx + fgShift, 152.0, 83.1, u_time, true) * 0.88;

  // 6. ACES filmic tone-mapping + sRGB + 1/255 dithering
  col = aces(col * 0.88);
  col = pow(col, vec3(1.0 / 2.2));
  float dither = (hash21(gl_FragCoord.xy + fract(u_time)) - hash21(gl_FragCoord.xy * 1.7 + 3.1)) / 255.0;
  col += dither;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;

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

function generateLorenzStrands() {
  const sigma = 10;
  const rho = 28;
  const beta = 8 / 3;
  const dt = 0.006;

  const seeds = [
    { x: 0.1, y: 0.0, z: 0.0, color: [229, 184, 105], alpha: 0.45 },
    { x: -0.11, y: 0.07, z: 0.04, color: [226, 232, 240], alpha: 0.32 },
    { x: 0.05, y: -0.09, z: 0.08, color: [147, 184, 238], alpha: 0.36 },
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

function initSpaceWebGL(canvas) {
  const gl =
    canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false }) ||
    canvas.getContext('experimental-webgl');
  if (!gl) return null;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  return {
    gl,
    prog,
    buf,
    uRes: gl.getUniformLocation(prog, 'u_res'),
    uDpr: gl.getUniformLocation(prog, 'u_dpr'),
    uTime: gl.getUniformLocation(prog, 'u_time'),
    uMouse: gl.getUniformLocation(prog, 'u_mouse'),
    uScroll: gl.getUniformLocation(prog, 'u_scroll'),
  };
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

    const glState = initSpaceWebGL(spaceCanvas);
    const sCtxFallback = !glState ? spaceCanvas.getContext('2d') : null;
    const fCtx = fractalCanvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let glDpr = dpr;

    const NARROW_MAX = 900;
    const isCoarsePointer = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

    const juliaBuf = document.createElement('canvas');
    // Smaller CPU-rendered Julia buffer on phones/tablets
    const jW = window.innerWidth <= NARROW_MAX ? 320 : 460;
    const jH = jW;
    juliaBuf.width = jW;
    juliaBuf.height = jH;
    const jCtx = juliaBuf.getContext('2d');
    const jImg = jCtx.createImageData(jW, jH);

    const apollonianCircles = generateApollonianGasket(5);
    const lorenzStrands = generateLorenzStrands();

    let pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = window.scrollY || 0;
    let smoothScroll = scrollY;

    let lastW = 0;
    let lastH = 0;

    const resize = () => {
      const nextW = window.innerWidth;
      let nextH = window.innerHeight;

      // Mobile browsers fire resize while the URL bar collapses/expands during scroll.
      // Keep the larger height so the backdrop doesn't reallocate/jump on every scroll.
      if (isCoarsePointer && lastW === nextW && lastH > 0) {
        nextH = Math.max(lastH, nextH);
        if (nextH === lastH) return;
      }

      lastW = nextW;
      lastH = nextH;
      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Cap the heavy procedural sky shader's resolution on small screens
      glDpr = Math.min(dpr, width <= NARROW_MAX ? 1 : 1.75);

      spaceCanvas.width = Math.floor(width * glDpr);
      spaceCanvas.height = Math.floor(height * glDpr);
      spaceCanvas.style.width = `${width}px`;
      spaceCanvas.style.height = `${height}px`;
      if (glState) {
        glState.gl.viewport(0, 0, spaceCanvas.width, spaceCanvas.height);
      }

      fractalCanvas.width = Math.floor(width * dpr);
      fractalCanvas.height = Math.floor(height * dpr);
      fractalCanvas.style.width = `${width}px`;
      fractalCanvas.style.height = `${height}px`;
      fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

    const updateJuliaBuffer = (t) => {
      const angle = t * 0.18 + pointer.x * 0.3;
      const cx = -0.745 + 0.038 * Math.cos(angle);
      const cy = 0.186 + 0.038 * Math.sin(angle * 0.85) + pointer.y * 0.02;
      const maxIter = 60;
      const data = jImg.data;
      const scale = 3.25;

      let idx = 0;
      for (let py = 0; py < jH; py++) {
        const zy0 = ((py / jH) - 0.5) * scale;
        for (let px = 0; px < jW; px++) {
          const rx = (px / jW) - 0.5;
          const ry = (py / jH) - 0.5;
          const radDist = Math.hypot(rx, ry) * 2;
          const edgeFade = radDist > 0.98 ? Math.max(0, (1.0 - radDist) * 50) : 1.0;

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

            const ridge = Math.pow(0.5 + 0.5 * Math.sin(smooth * 1.45), 6);
            const trapGlow = Math.exp(-minTrap * 16) * 0.5;

            const goldMix = Math.pow(norm, 1.25);
            const r = Math.floor(138 * (1 - goldMix) + 232 * goldMix + 24 * ridge);
            const g = Math.floor(172 * (1 - goldMix) + 190 * goldMix + 22 * ridge);
            const b = Math.floor(228 * (1 - goldMix) + 118 * goldMix + 18 * ridge);

            const lum = Math.max(0, norm - 0.08) * 0.85 + ridge * 0.38 + trapGlow * 0.25;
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

    const drawApollonian = (ctx, cx, cy, radius, t) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = 'lighter';

      const rot = t * 0.055 + pointer.x * 0.15;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);

      for (let i = 0; i < apollonianCircles.length; i++) {
        const c = apollonianCircles[i];
        if (c.depth === 0) continue;
        const rx = (c.x * cosR - c.y * sinR) * radius;
        const ry = (c.x * sinR + c.y * cosR) * radius;
        const rr = c.r * radius;
        if (rr < 0.7) continue;

        const pulse = 0.84 + 0.16 * Math.sin(t * 0.9 + c.depth * 0.9 + i * 0.05);
        if (c.depth === 1) {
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

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.03);
      ctx.globalCompositeOperation = 'lighter';
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(juliaBuf, -radius * 1.12, -radius * 1.12, radius * 2.24, radius * 2.24);
      ctx.restore();
    };

    const drawAttractor = (ctx, cx, cy, radius, t) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = 'lighter';

      const yaw = t * 0.20 + pointer.x * 0.4;
      const pitch = 0.42 + Math.sin(t * 0.11) * 0.15 + pointer.y * 0.22;
      const cyaw = Math.cos(yaw);
      const syaw = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const scale = radius * 0.037;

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
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = 'lighter';

      const n = 6;
      const d = 71 + Math.sin(t * 0.065 + pointer.x * 0.25) * 0.55;

      ctx.strokeStyle = 'rgba(186, 210, 244, 0.22)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const k = i * d * (Math.PI / 180);
        const r = radius * 0.96 * Math.sin(n * k);
        const x = r * Math.cos(k + t * 0.04);
        const y = r * Math.sin(k + t * 0.04);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(229, 184, 105, 0.46)';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const rad = (i * Math.PI) / 180;
        const r = radius * 0.96 * Math.sin(n * rad);
        const x = r * Math.cos(rad + t * 0.04);
        const y = r * Math.sin(rad + t * 0.04);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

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
    let stageEl = null;
    const startTime = performance.now();

    const render = (now) => {
      const t = (now - startTime) * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      smoothScroll += (scrollY - smoothScroll) * 0.14;

      if (glState) {
        const { gl, prog, uRes, uDpr, uTime, uMouse, uScroll } = glState;
        gl.useProgram(prog);
        gl.uniform2f(uRes, spaceCanvas.width, spaceCanvas.height);
        gl.uniform1f(uDpr, glDpr);
        gl.uniform1f(uTime, t);
        gl.uniform2f(uMouse, pointer.x, -pointer.y);
        gl.uniform1f(uScroll, smoothScroll);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      } else if (sCtxFallback) {
        sCtxFallback.fillStyle = '#000000';
        sCtxFallback.fillRect(0, 0, spaceCanvas.width, spaceCanvas.height);
      }

      fCtx.clearRect(0, 0, width, height);

      let mainRadius = width > NARROW_MAX ? Math.min(210, width * 0.175) : Math.min(155, width * 0.34);
      let mainCx = width > NARROW_MAX ? width * 0.5 + Math.min(width * 0.24, 285) : width * 0.5;
      let mainCy = width > NARROW_MAX ? 268 - scrollY * 0.26 : 215 - scrollY * 0.20;
      let fractalAlpha = 1;

      if (width <= NARROW_MAX) {
        // On small screens the fractal sits in the hero's stage slot: track its real position
        if (!stageEl || !stageEl.isConnected) {
          stageEl = document.querySelector('.fractal-stage-window');
        }
        const rect = stageEl ? stageEl.getBoundingClientRect() : null;
        if (rect && rect.width > 0 && rect.height > 0) {
          mainRadius = Math.min(170, rect.height * 0.5, rect.width * 0.42);
          mainCx = rect.left + rect.width / 2;
          mainCy = rect.top + rect.height / 2;
        } else {
          // Inner pages: keep it as a faint decorative backdrop so text stays legible
          fractalAlpha = 0.35;
        }
      }
      fCtx.globalAlpha = fractalAlpha;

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
      if (glState) {
        glState.gl.deleteBuffer(glState.buf);
        glState.gl.deleteProgram(glState.prog);
      }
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
