import { useEffect, useRef } from 'react';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import landAtlas from 'world-atlas/land-110m.json';
import type { Theme } from '../data/content';

interface DottedGlobeProps {
  theme: Theme;
  alt: string;
  caption: string;
  compact?: boolean;
}

type LatLon = [number, number];

// Canonical 4x4 Bayer ordered dithering threshold matrix
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

// Build high-precision 720x360 equirectangular land mask from official Natural Earth 110m data
const MASK_W = 720;
const MASK_H = 360;
let cachedLandMask: Uint8Array | null = null;

function getLandMask(): Uint8Array {
  if (cachedLandMask) return cachedLandMask;
  const mask = new Uint8Array(MASK_W * MASK_H);

  if (typeof document === 'undefined') {
    cachedLandMask = mask;
    return mask;
  }

  const canvas = document.createElement('canvas');
  canvas.width = MASK_W;
  canvas.height = MASK_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    cachedLandMask = mask;
    return mask;
  }

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, MASK_W, MASK_H);
  ctx.fillStyle = '#fff';

  const topo = landAtlas as unknown as Topology<{ land: GeometryCollection }>;
  const geo = feature(topo, topo.objects.land);

  const drawRing = (ring: number[][]) => {
    if (ring.length === 0) return;
    for (let i = 0; i < ring.length; i++) {
      const lon = ring[i][0];
      const lat = ring[i][1];
      const x = ((lon + 180) / 360) * MASK_W;
      const y = ((90 - lat) / 180) * MASK_H;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  for (const feat of geo.features) {
    const geom = feat.geometry;
    ctx.beginPath();
    if (geom.type === 'Polygon') {
      for (const ring of geom.coordinates) drawRing(ring);
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates) {
        for (const ring of poly) drawRing(ring);
      }
    }
    ctx.fill('evenodd');
  }

  const imgData = ctx.getImageData(0, 0, MASK_W, MASK_H).data;
  for (let i = 0; i < MASK_W * MASK_H; i++) {
    mask[i] = imgData[i * 4] > 127 ? 1 : 0;
  }

  cachedLandMask = mask;
  return mask;
}

function sampleLand(mask: Uint8Array, lat: number, lon: number): boolean {
  const row = Math.max(0, Math.min(MASK_H - 1, Math.floor(((90 - lat) / 180) * MASK_H)));
  let col = Math.floor(((lon + 180) / 360) * MASK_W) % MASK_W;
  if (col < 0) col += MASK_W;
  return mask[row * MASK_W + col] === 1;
}

/**
 * Right-handed world coordinates with zero X mirroring:
 * +Y = North Pole, +Z = Prime Meridian (0° lon), +X = East (+90°E lon).
 */
function latLonToVec(lat: number, lon: number): [number, number, number] {
  const phi = (lat * Math.PI) / 180;
  const lam = (lon * Math.PI) / 180;
  const cosPhi = Math.cos(phi);
  return [cosPhi * Math.sin(lam), Math.sin(phi), cosPhi * Math.cos(lam)];
}

/**
 * Forward projection centered at meridian `viewLon` and camera north tilt `pitch`.
 * East (+lon relative to viewLon) maps strictly to screen +X (right).
 */
function projectPoint(
  wx: number,
  wy: number,
  wz: number,
  viewLon: number,
  pitch: number
): [number, number, number] {
  const cosV = Math.cos(viewLon);
  const sinV = Math.sin(viewLon);
  const x1 = wx * cosV - wz * sinV;
  const z1 = wx * sinV + wz * cosV;

  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const y2 = wy * cosP - z1 * sinP;
  const z2 = wy * sinP + z1 * cosP;

  return [x1, y2, z2];
}

function slerp(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 1e-4) return a;
  const sinO = Math.sin(omega);
  const wa = Math.sin((1 - t) * omega) / sinO;
  const wb = Math.sin(t * omega) / sinO;
  return [a[0] * wa + b[0] * wb, a[1] * wa + b[1] * wb, a[2] * wa + b[2] * wb];
}

const HOME_NODE: LatLon = [-1.36, -48.37]; // Ananindeua, PA (mouth of the Amazon River)

// 12 well-distributed world capitals (real coordinates)
const CAPITAL_NODES: { name: string; coords: LatLon }[] = [
  { name: 'Brasília', coords: [-15.79, -47.88] },
  { name: 'Buenos Aires', coords: [-34.6, -58.38] },
  { name: 'Bogotá', coords: [4.71, -74.07] },
  { name: 'Ciudad de México', coords: [19.43, -99.13] },
  { name: 'Washington, D.C.', coords: [38.91, -77.04] },
  { name: 'Lisboa', coords: [38.72, -9.14] },
  { name: 'London', coords: [51.51, -0.13] },
  { name: 'Cairo', coords: [30.04, 31.24] },
  { name: 'Nairobi', coords: [-1.29, 36.82] },
  { name: 'New Delhi', coords: [28.61, 77.21] },
  { name: 'Tokyo', coords: [35.68, 139.65] },
  { name: 'Canberra', coords: [-35.28, 149.13] },
];

const RGB = {
  black: [11, 11, 13] as [number, number, number],
  graphite: [22, 23, 27] as [number, number, number],
  surface: [30, 31, 36] as [number, number, number],
  bone: [242, 240, 235] as [number, number, number],
  silver: [168, 171, 179] as [number, number, number],
  metallic: [201, 204, 209] as [number, number, number],
  crimson: [200, 16, 46] as [number, number, number],
  flame: [230, 46, 27] as [number, number, number],
  orange: [240, 100, 20] as [number, number, number],
  amber: [245, 166, 35] as [number, number, number],
  magenta: [142, 36, 77] as [number, number, number],
};

export function DottedGlobe({
  theme,
  alt,
  caption,
  compact = false,
}: DottedGlobeProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    // Facing -42° lon, +0.24 rad tilt so Ananindeua/Americas + transatlantic capitals are visible immediately
    viewLon: (-42 * Math.PI) / 180,
    pitch: 0.24,
    dragging: false,
    pointerId: -1,
    dragMode: 'undecided' as 'undecided' | 'globe' | 'scroll',
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    velLon: 0,
    velPitch: 0,
    inView: true,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const landMask = getLandMask();
    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const size = 192;
    canvas.width = size;
    canvas.height = size;
    const img = ctx.createImageData(size, size);
    const data = img.data;

    const isDark = theme === 'dark';
    const bg = isDark ? RGB.black : RGB.bone;
    const cx = size * 0.5;
    const cy = size * 0.5;
    const radius = size * 0.405;

    // Directional lighting from upper-left front
    const lx = -0.42;
    const ly = 0.52;
    const lz = 0.74;

    const homeVec = latLonToVec(HOME_NODE[0], HOME_NODE[1]);
    const arcs = CAPITAL_NODES.map(({ coords }, i) => {
      const vec = latLonToVec(coords[0], coords[1]);
      const dot = Math.max(
        -1,
        Math.min(1, homeVec[0] * vec[0] + homeVec[1] * vec[1] + homeVec[2] * vec[2])
      );
      const omega = Math.acos(dot);
      return {
        vec,
        omega,
        peakLift: 0.065 + 0.115 * (omega / Math.PI),
        steps: Math.max(30, Math.round(omega * 38)),
        // Calm staggered cycle per arc so pulses travel smoothly without marching in lockstep
        phaseOffset: (i * 0.61803398875) % 1,
        speed: 0.16 + (i % 3) * 0.025,
      };
    });

    let rafId = 0;
    let pulsePhase = 0;

    const setPixel = (px: number, py: number, color: [number, number, number]) => {
      if (px < 0 || px >= size || py < 0 || py >= size) return;
      const idx = (py * size + px) * 4;
      data[idx] = color[0];
      data[idx + 1] = color[1];
      data[idx + 2] = color[2];
      data[idx + 3] = 255;
    };

    const blendPixel = (
      px: number,
      py: number,
      color: [number, number, number],
      alpha: number
    ) => {
      if (px < 0 || px >= size || py < 0 || py >= size || alpha <= 0) return;
      const idx = (py * size + px) * 4;
      const srcA = Math.min(1, alpha);
      const dstA = data[idx + 3] / 255;
      const outA = srcA + dstA * (1 - srcA);
      if (outA <= 0) return;
      data[idx] = Math.round((color[0] * srcA + data[idx] * dstA * (1 - srcA)) / outA);
      data[idx + 1] = Math.round((color[1] * srcA + data[idx + 1] * dstA * (1 - srcA)) / outA);
      data[idx + 2] = Math.round((color[2] * srcA + data[idx + 2] * dstA * (1 - srcA)) / outA);
      data[idx + 3] = Math.round(outA * 255);
    };

    const draw = () => {
      const { viewLon, pitch } = stateRef.current;
      const cosV = Math.cos(viewLon);
      const sinV = Math.sin(viewLon);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      for (let i = 0; i < data.length; i += 4) {
        data[i + 3] = 0;
      }

      for (let py = 0; py < size; py++) {
        const ny = (cy - py) / radius;
        const ny2 = ny * ny;

        for (let px = 0; px < size; px++) {
          const nx = (px - cx) / radius;
          const r2 = nx * nx + ny2;
          const bayer = (BAYER_4X4[py & 3][px & 3] + 0.5) / 16;

          if (r2 > 1.0) {
            continue;
          }

          const nz = Math.sqrt(Math.max(0, 1 - r2));

          // Exact unmirrored inverse of projectPoint:
          const wy = ny * cosP + nz * sinP;
          const z1 = -ny * sinP + nz * cosP;
          const wx = nx * cosV + z1 * sinV;
          const wz = -nx * sinV + z1 * cosV;

          const lat = (Math.asin(Math.max(-1, Math.min(1, wy))) * 180) / Math.PI;
          const lon = (Math.atan2(wx, wz) * 180) / Math.PI;
          const land = sampleLand(landMask, lat, lon);

          const ndl = Math.max(0, nx * lx + ny * ly + nz * lz);
          const rim = Math.pow(1 - nz, 2.3);

          if (isDark) {
            if (land) {
              if (rim > 0.6 && bayer < rim * 0.85) {
                setPixel(px, py, ndl > 0.35 ? RGB.orange : RGB.crimson);
              } else if (ndl > 0.5) {
                setPixel(px, py, bayer < ndl ? RGB.bone : RGB.metallic);
              } else if (ndl > 0.22) {
                setPixel(px, py, bayer < ndl + 0.16 ? RGB.silver : RGB.crimson);
              } else {
                setPixel(
                  px,
                  py,
                  bayer < 0.45 ? RGB.crimson : bayer < 0.7 ? RGB.magenta : RGB.graphite
                );
              }
            } else {
              const gridLine =
                Math.abs(((lat + 90) % 30) - 15) < 0.65 ||
                Math.abs(((lon + 180) % 30) - 15) < 0.65;
              if (gridLine && bayer < 0.42 + ndl * 0.25) {
                setPixel(px, py, rim > 0.52 ? RGB.crimson : RGB.surface);
              } else if (rim > 0.65 && bayer < rim * 0.72) {
                setPixel(px, py, RGB.crimson);
              } else if (ndl > 0.12 && bayer < ndl * 0.14) {
                setPixel(px, py, RGB.graphite);
              } else if (ndl <= 0.12 && bayer < 0.06) {
                setPixel(px, py, RGB.magenta);
              } else {
                setPixel(px, py, bg);
              }
            }
          } else {
            if (land) {
              if (rim > 0.62 && bayer < rim * 0.85) {
                setPixel(px, py, RGB.crimson);
              } else if (ndl > 0.45) {
                setPixel(px, py, bayer < 0.8 ? RGB.black : RGB.crimson);
              } else {
                setPixel(px, py, bayer < 0.9 ? RGB.black : RGB.graphite);
              }
            } else {
              const gridLine =
                Math.abs(((lat + 90) % 30) - 15) < 0.6 ||
                Math.abs(((lon + 180) % 30) - 15) < 0.6;
              if (gridLine && bayer < 0.24) {
                setPixel(px, py, RGB.crimson);
              } else if (rim > 0.68 && bayer < rim * 0.4) {
                setPixel(px, py, RGB.crimson);
              } else if (bayer < 0.06 * (1 - ndl)) {
                setPixel(px, py, RGB.graphite);
              } else {
                setPixel(px, py, RGB.bone);
              }
            }
          }
        }
      }

      // Great-circle arcs from Ananindeua, PA to 12 world capitals
      const arcColor = RGB.crimson;
      const arcHighlight = isDark ? RGB.amber : RGB.flame;
      const arcAlpha = isDark ? 0.72 : 0.74;

      for (let i = 0; i < arcs.length; i++) {
        const arc = arcs[i];
        const { vec: target, peakLift, steps, phaseOffset, speed } = arc;

        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const p = slerp(homeVec, target, t);
          const lift = 1 + Math.sin(t * Math.PI) * peakLift;
          const [rx, ry, rz] = projectPoint(
            p[0] * lift,
            p[1] * lift,
            p[2] * lift,
            viewLon,
            pitch
          );
          // True hemisphere/sphere occlusion: hide arc segments behind the opaque globe disk
          if (rz < 0 && rx * rx + ry * ry < 1.0) continue;
          const px = Math.round(cx + rx * radius);
          const py = Math.round(cy - ry * radius);
          // Subtle warm modulation along arcs without clutter
          const color = s % 5 === 0 ? (isDark ? RGB.orange : RGB.flame) : arcColor;
          const depthFade = rz < 0 ? 0.48 : Math.min(1, 0.58 + rz * 0.42);
          blendPixel(px, py, color, arcAlpha * depthFade);
        }

        // Discreet marker on each visible capital
        const [trx, try_, trz] = projectPoint(target[0], target[1], target[2], viewLon, pitch);
        if (trz > 0.04) {
          const tx = Math.round(cx + trx * radius);
          const ty = Math.round(cy - try_ * radius);
          setPixel(tx, ty, isDark ? RGB.amber : RGB.flame);
          blendPixel(tx + 1, ty, isDark ? RGB.orange : RGB.crimson, 0.75);
          blendPixel(tx - 1, ty, isDark ? RGB.orange : RGB.crimson, 0.48);
          blendPixel(tx, ty + 1, isDark ? RGB.orange : RGB.crimson, 0.75);
          blendPixel(tx, ty - 1, isDark ? RGB.orange : RGB.crimson, 0.48);
        }

        // Calm travelling pulse along each arc (paused under prefers-reduced-motion)
        if (!reducedMotion) {
          const headT = (pulsePhase * speed + phaseOffset) % 1;
          for (let trail = 3; trail >= 0; trail--) {
            const ptT = headT - trail * 0.028;
            if (ptT < 0 || ptT > 1) continue;
            const p = slerp(homeVec, target, ptT);
            const lift = 1 + Math.sin(ptT * Math.PI) * peakLift;
            const [prx, pry, prz] = projectPoint(
              p[0] * lift,
              p[1] * lift,
              p[2] * lift,
              viewLon,
              pitch
            );
            if (prz < 0 && prx * prx + pry * pry < 1.0) continue;
            const ax = Math.round(cx + prx * radius);
            const ay = Math.round(cy - pry * radius);
            const strength = 1 - trail * 0.24;
            if (trail === 0) {
              setPixel(ax, ay, RGB.amber);
              blendPixel(ax + 1, ay, arcHighlight, 0.9);
              blendPixel(ax, ay + 1, arcHighlight, 0.9);
            } else {
              blendPixel(
                ax,
                ay,
                trail === 1 ? (isDark ? RGB.amber : RGB.orange) : isDark ? RGB.orange : RGB.crimson,
                strength * 0.85
              );
            }
          }
        }
      }

      // Ananindeua, PA marker (northern Brazil, Amazon delta)
      const [hrx, hry, hrz] = projectPoint(homeVec[0], homeVec[1], homeVec[2], viewLon, pitch);
      if (hrz > 0) {
        const hx = Math.round(cx + hrx * radius);
        const hy = Math.round(cy - hry * radius);
        const ringR = reducedMotion ? 5 : 4 + Math.round(Math.sin(pulsePhase * 2.4) * 1.4);
        for (let dy = -ringR; dy <= ringR; dy++) {
          for (let dx = -ringR; dx <= ringR; dx++) {
            const d = Math.hypot(dx, dy);
            if (Math.abs(d - ringR) < 0.7 && (dx + dy) % 2 === 0) {
              setPixel(hx + dx, hy + dy, isDark ? RGB.amber : RGB.crimson);
            }
          }
        }
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            setPixel(hx + dx, hy + dy, dx === 0 && dy === 0 ? RGB.bone : RGB.orange);
          }
        }
      }

      ctx.putImageData(img, 0, 0);
    };

    let lastFrameTime = performance.now();

    const tick = (now: number) => {
      const s = stateRef.current;
      const dt = Math.min(48, Math.max(8, now - lastFrameTime));
      lastFrameTime = now;
      const dtScale = dt / 16.67;

      if (s.inView || s.dragging) {
        if (!s.dragging && !reducedMotion) {
          // Real Earth rotates West -> East: seen from outside, continents drift LEFT to RIGHT (viewLon decreases)
          s.viewLon -= 0.0036 * dtScale;
          s.viewLon += s.velLon * dtScale;
          s.pitch = Math.max(-0.85, Math.min(0.85, s.pitch + s.velPitch * dtScale));
          s.velLon *= Math.pow(0.945, dtScale);
          s.velPitch *= Math.pow(0.91, dtScale);
          if (Math.abs(s.velLon) < 0.00008) s.velLon = 0;
          if (Math.abs(s.velPitch) < 0.00008) s.velPitch = 0;
          pulsePhase += 0.024 * dtScale;
        }
        draw();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined' && containerRef.current
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                stateRef.current.inView = entry.isIntersecting;
                if (entry.isIntersecting && reducedMotion) {
                  draw();
                }
              }
            },
            { threshold: 0.02 }
          )
        : null;

    if (observer && containerRef.current) {
      observer.observe(containerRef.current);
    }

    draw();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    const onPointerDown = (e: PointerEvent) => {
      const s = stateRef.current;
      s.pointerId = e.pointerId;
      s.startX = e.clientX;
      s.startY = e.clientY;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.lastTime = performance.now();

      if (e.pointerType === 'touch') {
        // Defer capture until horizontal intent is confirmed so vertical page scroll never locks
        s.dragMode = 'undecided';
        s.dragging = false;
      } else {
        s.dragMode = 'globe';
        s.dragging = true;
        s.velLon = 0;
        s.velPitch = 0;
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const s = stateRef.current;
      if (e.pointerId !== s.pointerId) return;

      if (s.dragMode === 'scroll') return;

      if (s.dragMode === 'undecided') {
        const totalDx = Math.abs(e.clientX - s.startX);
        const totalDy = Math.abs(e.clientY - s.startY);
        if (totalDx < 5 && totalDy < 5) return;
        if (totalDy > totalDx) {
          s.dragMode = 'scroll';
          return;
        }
        s.dragMode = 'globe';
        s.dragging = true;
        s.velLon = 0;
        s.velPitch = 0;
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }

      if (!s.dragging) return;

      const now = performance.now();
      const dt = Math.max(8, now - s.lastTime);
      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.lastTime = now;

      // Dragging RIGHT moves continents RIGHT naturally (viewLon decreases)
      const dLon = -dx * 0.0072;
      const dPitch = dy * 0.0052;
      s.viewLon += dLon;
      s.pitch = Math.max(-0.85, Math.min(0.85, s.pitch + dPitch));

      // Smoothed per-frame velocity for crisp coasting inertia on release
      const instantLon = Math.max(-0.14, Math.min(0.14, (dLon / dt) * 16.67));
      const instantPitch = Math.max(-0.08, Math.min(0.08, (dPitch / dt) * 16.67));
      s.velLon = s.velLon * 0.45 + instantLon * 0.55;
      s.velPitch = s.velPitch * 0.45 + instantPitch * 0.55;

      if (reducedMotion) draw();
    };

    const onPointerUp = (e: PointerEvent) => {
      const s = stateRef.current;
      if (e.pointerId !== s.pointerId) return;
      s.dragging = false;
      s.dragMode = 'undecided';
      s.pointerId = -1;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const s = stateRef.current;
      const stepLon = 0.14;
      const stepPitch = 0.08;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        s.viewLon -= stepLon;
        s.velLon = reducedMotion ? 0 : -0.025;
        if (reducedMotion) draw();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        s.viewLon += stepLon;
        s.velLon = reducedMotion ? 0 : 0.025;
        if (reducedMotion) draw();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        s.pitch = Math.min(0.85, s.pitch + stepPitch);
        s.velPitch = reducedMotion ? 0 : 0.012;
        if (reducedMotion) draw();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        s.pitch = Math.max(-0.85, s.pitch - stepPitch);
        s.velPitch = reducedMotion ? 0 : -0.012;
        if (reducedMotion) draw();
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('keydown', onKeyDown);
    };
  }, [theme]);

  return (
    <figure
      ref={containerRef}
      className={`relative flex flex-col items-center justify-center w-full ${
        compact ? 'min-h-0' : 'h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[440px]'
      }`}
    >
      <div
        className={`relative flex items-center justify-center w-full aspect-square mx-auto ${
          compact
            ? 'max-w-[280px] sm:max-w-[360px] lg:max-w-[420px]'
            : 'max-w-[300px] sm:max-w-[400px] lg:max-w-[440px]'
        }`}
      >
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="img"
          aria-label={caption ? `${alt}. ${caption}` : alt}
          className="w-full h-full pixelated cursor-grab active:cursor-grabbing touch-pan-y select-none rounded-full transition-transform duration-200 focus-visible:outline-offset-4"
        />
      </div>
      <figcaption className="mt-3 font-mono text-xs leading-snug text-[var(--ink-secondary)] text-center px-2">
        {caption}
      </figcaption>
    </figure>
  );
}
