"use client";

import React, { useEffect, useRef } from "react";

interface Neuron {
  x: number; // 0..1 across padded full width
  y: number; // 0..1 across wrapped vertical world
  radius: number;
  isHub: boolean;
  isWarm: boolean;
  driftAmpX: number;
  driftAmpY: number;
  driftFreqX: number;
  driftFreqY: number;
  phaseX: number;
  phaseY: number;
  baseAlpha: number;
}

interface Synapse {
  a: number;
  b: number;
  curveOffset: number;
  strength: number;
}

interface Pulse {
  synapseIdx: number;
  progress: number;
  speed: number;
  warm: boolean;
}

interface PlaneGeometryConfig {
  seed: number;
  nodeCount: number;
  clusterCount: number;
  maxDistPxRatio: number; // max connection distance relative to min(width, height)
  maxNeighbors: number;
  scrollFactor: number;
  mouseXFactor: number;
  mouseYFactor: number;
  lineWidth: number;
  minRadius: number;
  maxRadius: number;
  pulseCount: number;
  aspectRatio: number; // worldW / worldH for isotropic distance & full-bleed spread
}

interface PlanePalette {
  lineColor: [number, number, number];
  lineAlpha: number;
  coolColor: [number, number, number];
  warmColor: [number, number, number];
  nodeAlphaBoost: number;
}

type ThemeKey =
  | "light-clean"
  | "light-vibrant"
  | "dark-neon"
  | "dark-elegant";

const THEME_PALETTES: Record<ThemeKey, [PlanePalette, PlanePalette, PlanePalette]> = {
  "light-clean": [
    {
      lineColor: [99, 102, 241],
      lineAlpha: 0.28,
      coolColor: [56, 189, 248],
      warmColor: [245, 158, 11],
      nodeAlphaBoost: 1.05,
    },
    {
      lineColor: [2, 132, 199],
      lineAlpha: 0.26,
      coolColor: [14, 165, 233],
      warmColor: [217, 119, 6],
      nodeAlphaBoost: 1.0,
    },
    {
      lineColor: [13, 148, 136],
      lineAlpha: 0.24,
      coolColor: [13, 148, 136],
      warmColor: [234, 88, 12],
      nodeAlphaBoost: 1.0,
    },
  ],
  "light-vibrant": [
    {
      lineColor: [124, 58, 237],
      lineAlpha: 0.26,
      coolColor: [79, 70, 229],
      warmColor: [219, 39, 119],
      nodeAlphaBoost: 1.05,
    },
    {
      lineColor: [147, 51, 234],
      lineAlpha: 0.24,
      coolColor: [124, 58, 237],
      warmColor: [245, 158, 11],
      nodeAlphaBoost: 1.0,
    },
    {
      lineColor: [219, 39, 119],
      lineAlpha: 0.22,
      coolColor: [99, 102, 241],
      warmColor: [236, 72, 153],
      nodeAlphaBoost: 1.0,
    },
  ],
  "dark-neon": [
    {
      lineColor: [56, 189, 248],
      lineAlpha: 0.34,
      coolColor: [56, 189, 248],
      warmColor: [251, 191, 36],
      nodeAlphaBoost: 1.25,
    },
    {
      lineColor: [14, 165, 233],
      lineAlpha: 0.34,
      coolColor: [52, 211, 153],
      warmColor: [251, 146, 60],
      nodeAlphaBoost: 1.25,
    },
    {
      lineColor: [45, 212, 191],
      lineAlpha: 0.32,
      coolColor: [125, 211, 252],
      warmColor: [253, 224, 71],
      nodeAlphaBoost: 1.25,
    },
  ],
  "dark-elegant": [
    {
      lineColor: [180, 155, 95],
      lineAlpha: 0.26,
      coolColor: [212, 175, 55],
      warmColor: [245, 222, 155],
      nodeAlphaBoost: 1.15,
    },
    {
      lineColor: [212, 175, 55],
      lineAlpha: 0.25,
      coolColor: [197, 160, 89],
      warmColor: [253, 230, 138],
      nodeAlphaBoost: 1.15,
    },
    {
      lineColor: [180, 138, 62],
      lineAlpha: 0.24,
      coolColor: [226, 212, 168],
      warmColor: [212, 175, 55],
      nodeAlphaBoost: 1.15,
    },
  ],
};

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildNeuralPlane(cfg: PlaneGeometryConfig) {
  const rand = createRng(cfg.seed);
  const neurons: Neuron[] = [];

  // Stratified full-bleed clusters so neurons reach both left & right edges even on narrow phones
  const clusters: { cx: number; cy: number; spreadX: number; spreadY: number }[] = [];
  for (let i = 0; i < cfg.clusterCount; i++) {
    // Alternate across horizontal zones so clusters never clump solely in the center
    const zoneX = (i % 3) / 2; // 0 (left), 0.5 (center), 1.0 (right)
    const cx = Math.max(-0.04, Math.min(1.04, zoneX + (rand() - 0.5) * 0.36));
    const cy = (i + 0.15 + rand() * 0.7) / cfg.clusterCount;
    clusters.push({
      cx,
      cy: cy % 1,
      spreadX: 0.18 + rand() * 0.18,
      spreadY: 0.12 + rand() * 0.12,
    });
  }

  for (let i = 0; i < cfg.nodeCount; i++) {
    let x: number;
    let y: number;
    // 60% around full-bleed organic clusters, 40% dispersed across entire edge-to-edge canvas
    if (rand() < 0.6 && clusters.length > 0) {
      const cl = clusters[Math.floor(rand() * clusters.length)];
      const angle = rand() * Math.PI * 2;
      const dist = (rand() + rand()) * 0.5;
      x = Math.max(-0.05, Math.min(1.05, cl.cx + Math.cos(angle) * dist * cl.spreadX));
      y = (cl.cy + Math.sin(angle) * dist * cl.spreadY + 1) % 1;
    } else {
      x = -0.04 + rand() * 1.08;
      y = rand();
    }

    const isHub = rand() < 0.17;
    const isWarm = isHub ? rand() < 0.56 : rand() < 0.18;
    const radius = isHub
      ? cfg.maxRadius * (0.88 + rand() * 0.32)
      : cfg.minRadius + rand() * (cfg.maxRadius - cfg.minRadius) * 0.65;

    neurons.push({
      x,
      y,
      radius,
      isHub,
      isWarm,
      driftAmpX: 3.0 + rand() * 6.5,
      driftAmpY: 3.0 + rand() * 6.5,
      driftFreqX: 0.00012 + rand() * 0.00017,
      driftFreqY: 0.00011 + rand() * 0.00016,
      phaseX: rand() * Math.PI * 2,
      phaseY: rand() * Math.PI * 2,
      baseAlpha: isHub ? 0.75 + rand() * 0.2 : 0.4 + rand() * 0.3,
    });
  }

  // Aspect-corrected isotropic neighbor search so connections look naturally organic on portrait & landscape
  const synapses: Synapse[] = [];
  const edgeSet = new Set<string>();
  const aspect = cfg.aspectRatio; // worldW / worldH

  for (let i = 0; i < neurons.length; i++) {
    const a = neurons[i];
    const candidates: { idx: number; dist: number }[] = [];

    for (let j = 0; j < neurons.length; j++) {
      if (i === j) continue;
      const b = neurons[j];
      const dx = (a.x - b.x) * Math.max(aspect, 0.55);
      let dy = Math.abs(a.y - b.y);
      if (dy > 0.5) dy = 1 - dy;
      const dist = Math.hypot(dx, dy);
      if (dist <= cfg.maxDistPxRatio) {
        candidates.push({ idx: j, dist });
      }
    }

    candidates.sort((u, v) => u.dist - v.dist);
    const limit = a.isHub ? cfg.maxNeighbors + 2 : cfg.maxNeighbors;

    for (let k = 0; k < Math.min(limit, candidates.length); k++) {
      const j = candidates[k].idx;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (edgeSet.has(key)) continue;
      edgeSet.add(key);

      synapses.push({
        a: i,
        b: j,
        curveOffset: (rand() - 0.5) * 0.26,
        strength: 1 - candidates[k].dist / cfg.maxDistPxRatio,
      });
    }
  }

  const pulses: Pulse[] = [];
  if (synapses.length > 0) {
    for (let p = 0; p < cfg.pulseCount; p++) {
      pulses.push({
        synapseIdx: Math.floor(rand() * synapses.length),
        progress: rand(),
        speed: 0.00018 + rand() * 0.00022,
        warm: rand() < 0.45,
      });
    }
  }

  return { neurons, synapses, pulses, rand };
}

/**
 * Multi-Theme Organic Neural Network Backdrop
 *
 * - Desktop / Laptop (hover + fine pointer): 3-canvas optical depth-of-field
 *   pipeline at 60fps with CSS blur planes, DPR up to 2, scroll + mouse parallax.
 * - Portable touch devices (hover: none & pointer: coarse): true 2-plane optical DOF:
 *   1) Far defocused neural plane rendered ONCE onto a low-res GPU-blurred canvas
 *      and shifted purely via hardware `translate3d` on scroll (zero per-frame redraw).
 *   2) Crisp near neural plane at 30fps, DPR 1, full edge-to-edge organic spread.
 */
export default function WeightlessBackdrop() {
  const farCanvasRef = useRef<HTMLCanvasElement>(null);
  const midCanvasRef = useRef<HTMLCanvasElement>(null);
  const nearCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const farCanvas = farCanvasRef.current;
    const midCanvas = midCanvasRef.current;
    const nearCanvas = nearCanvasRef.current;
    if (!farCanvas || !midCanvas || !nearCanvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isPortableTouch = window.matchMedia(
      "(hover: none) and (pointer: coarse)"
    ).matches;

    const farCtx = farCanvas.getContext("2d");
    const midCtx = midCanvas.getContext("2d");
    const nearCtx = nearCanvas.getContext("2d");
    if (!farCtx || !nearCtx || (!isPortableTouch && !midCtx)) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let worldH = Math.max(height * 1.45, 1150);

    const getAspect = () => (width * 1.12) / Math.max(height * 1.45, 1150);

    const buildPlanesForViewport = () => {
      const aspect = getAspect();
      const configs: PlaneGeometryConfig[] = isPortableTouch
        ? [
            // Portable Plane 1 (Far): Pre-rendered static out-of-focus neural depth field
            {
              seed: 104729,
              nodeCount: 28,
              clusterCount: 6,
              maxDistPxRatio: 0.28,
              maxNeighbors: 3,
              scrollFactor: 0.14,
              mouseXFactor: 0,
              mouseYFactor: 0,
              lineWidth: 2.2,
              minRadius: 4.0,
              maxRadius: 7.2,
              pulseCount: 0,
              aspectRatio: aspect,
            },
            // Unused placeholder on mobile (mid canvas hidden)
            {
              seed: 224737,
              nodeCount: 0,
              clusterCount: 0,
              maxDistPxRatio: 0.2,
              maxNeighbors: 0,
              scrollFactor: 0.27,
              mouseXFactor: 0,
              mouseYFactor: 0,
              lineWidth: 1,
              minRadius: 2,
              maxRadius: 4,
              pulseCount: 0,
              aspectRatio: aspect,
            },
            // Portable Plane 3 (Near): Crisp full-bleed foreground neural network (30fps)
            {
              seed: 350377,
              nodeCount: 34,
              clusterCount: 6,
              maxDistPxRatio: 0.26,
              maxNeighbors: 3,
              scrollFactor: 0.42,
              mouseXFactor: 0,
              mouseYFactor: 0,
              lineWidth: 1.05,
              minRadius: 1.8,
              maxRadius: 3.6,
              pulseCount: 4,
              aspectRatio: aspect,
            },
          ]
        : [
            // Desktop Plane 1: Far defocused neural horizon (CSS blur 4.2px)
            {
              seed: 104729,
              nodeCount: 34,
              clusterCount: 6,
              maxDistPxRatio: 0.24,
              maxNeighbors: 3,
              scrollFactor: 0.1,
              mouseXFactor: -16,
              mouseYFactor: -12,
              lineWidth: 1.6,
              minRadius: 3.4,
              maxRadius: 6.2,
              pulseCount: 4,
              aspectRatio: aspect,
            },
            // Desktop Plane 2: Mid soft-focus cortical network (CSS blur 1.1px)
            {
              seed: 224737,
              nodeCount: 46,
              clusterCount: 8,
              maxDistPxRatio: 0.2,
              maxNeighbors: 3,
              scrollFactor: 0.27,
              mouseXFactor: -34,
              mouseYFactor: -26,
              lineWidth: 1.15,
              minRadius: 2.2,
              maxRadius: 4.4,
              pulseCount: 6,
              aspectRatio: aspect,
            },
            // Desktop Plane 3: Near razor-sharp focal filaments (CSS blur 0px)
            {
              seed: 350377,
              nodeCount: 38,
              clusterCount: 7,
              maxDistPxRatio: 0.19,
              maxNeighbors: 3,
              scrollFactor: 0.48,
              mouseXFactor: -56,
              mouseYFactor: -42,
              lineWidth: 0.95,
              minRadius: 1.6,
              maxRadius: 3.3,
              pulseCount: 5,
              aspectRatio: aspect,
            },
          ];

      return configs.map((cfg) => ({
        cfg,
        data: buildNeuralPlane(cfg),
      }));
    };

    let planes = buildPlanesForViewport();

    const getActivePalettes = (): [PlanePalette, PlanePalette, PlanePalette] => {
      const attr = document.documentElement.getAttribute(
        "data-theme"
      ) as ThemeKey | null;
      if (attr && THEME_PALETTES[attr]) {
        return THEME_PALETTES[attr];
      }
      return THEME_PALETTES["light-clean"];
    };

    const drawStaticMobileFarPlane = () => {
      if (!isPortableTouch) return;
      const farPlane = planes[0];
      const pal = getActivePalettes()[0];
      const tileH = Math.max(height * 1.45, 1150);
      const totalH = tileH * 2; // 2x tile height so GPU translate3d wraps seamlessly!
      const farScale = 0.5; // Half-res bitmap = natural soft optical blur + 4x less memory

      farCanvas.width = Math.floor(width * farScale);
      farCanvas.height = Math.floor(totalH * farScale);
      farCanvas.style.width = `${width}px`;
      farCanvas.style.height = `${totalH}px`;
      farCtx.setTransform(farScale, 0, 0, farScale, 0, 0);
      farCtx.clearRect(0, 0, width, totalH);

      const padX = width * 0.06;
      const worldW = width + padX * 2;
      const [lr, lg, lb] = pal.lineColor;

      // Render 2 identical vertical tiles so shifting 0..-tileH loops seamlessly
      for (let tile = 0; tile < 2; tile++) {
        const yOffset = tile * tileH;
        const coords = farPlane.data.neurons.map((n) => ({
          x: -padX + n.x * worldW,
          y: yOffset + n.y * tileH,
        }));

        farCtx.lineWidth = farPlane.cfg.lineWidth;
        for (const syn of farPlane.data.synapses) {
          const pa = coords[syn.a];
          const pb = coords[syn.b];
          if (Math.abs(pa.y - pb.y) > tileH * 0.42) continue;

          const midX = (pa.x + pb.x) * 0.5;
          const midY = (pa.y + pb.y) * 0.5;
          const dx = pb.x - pa.x;
          const dy = pb.y - pa.y;
          const ctrlX = midX - dy * syn.curveOffset;
          const ctrlY = midY + dx * syn.curveOffset;

          const alpha = pal.lineAlpha * (0.5 + syn.strength * 0.5);
          farCtx.strokeStyle = `rgba(${lr}, ${lg}, ${lb}, ${alpha.toFixed(3)})`;
          farCtx.beginPath();
          farCtx.moveTo(pa.x, pa.y);
          farCtx.quadraticCurveTo(ctrlX, ctrlY, pb.x, pb.y);
          farCtx.stroke();
        }

        for (let i = 0; i < farPlane.data.neurons.length; i++) {
          const n = farPlane.data.neurons[i];
          const p = coords[i];
          const [nr, ng, nb] = n.isWarm ? pal.warmColor : pal.coolColor;
          const alpha = Math.min(1, n.baseAlpha * pal.nodeAlphaBoost);

          if (n.isHub) {
            farCtx.fillStyle = `rgba(${nr}, ${ng}, ${nb}, ${(alpha * 0.25).toFixed(3)})`;
            farCtx.beginPath();
            farCtx.arc(p.x, p.y, n.radius * 3.0, 0, Math.PI * 2);
            farCtx.fill();
          }

          farCtx.fillStyle = `rgba(${nr}, ${ng}, ${nb}, ${alpha.toFixed(3)})`;
          farCtx.beginPath();
          farCtx.arc(p.x, p.y, n.radius, 0, Math.PI * 2);
          farCtx.fill();
        }
      }
    };

    const resize = () => {
      const prevWidth = width;
      width = window.innerWidth;
      height = window.innerHeight;
      worldH = Math.max(height * 1.45, 1150);

      // Rebuild aspect-corrected layout if orientation/width changed significantly
      if (Math.abs(width - prevWidth) > 40) {
        planes = buildPlanesForViewport();
      }

      if (isPortableTouch) {
        // Near live canvas at DPR 1
        nearCanvas.width = Math.floor(width);
        nearCanvas.height = Math.floor(height);
        nearCanvas.style.width = `${width}px`;
        nearCanvas.style.height = `${height}px`;
        nearCtx.setTransform(1, 0, 0, 1, 0, 0);

        // Pre-render static defocused far plane once
        drawStaticMobileFarPlane();
      } else {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const desktopCanvases = [farCanvas, midCanvas, nearCanvas];
        const desktopCtxs = [farCtx, midCtx!, nearCtx];
        farCanvas.style.transform = "";
        desktopCanvases.forEach((canvas, idx) => {
          canvas.width = Math.floor(width * dpr);
          canvas.height = Math.floor(height * dpr);
          canvas.style.width = `${width}px`;
          canvas.style.height = `${height}px`;
          desktopCtxs[idx].setTransform(dpr, 0, 0, dpr, 0, 0);
        });
      }
    };

    resize();

    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let lastDrawTime = 0;
    const startTime = lastTime;
    const minFrameInterval = isPortableTouch ? 1000 / 30 : 0;

    const onScroll = () => {
      targetScrollY = window.scrollY;
    };

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!isPortableTouch) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    const drawLivePlane = (
      ctx: CanvasRenderingContext2D,
      cfg: PlaneGeometryConfig,
      pal: PlanePalette,
      data: ReturnType<typeof buildNeuralPlane>,
      elapsed: number,
      dt: number
    ) => {
      ctx.clearRect(0, 0, width, height);

      const padX = width * 0.06;
      const worldW = width + padX * 2;

      const scrollShift =
        (((currentScrollY * cfg.scrollFactor) % worldH) + worldH) % worldH;
      const mouseOffsetX = currentMouseX * cfg.mouseXFactor;
      const mouseOffsetY = currentMouseY * cfg.mouseYFactor;

      const coords = data.neurons.map((n) => {
        const driftX = prefersReduced
          ? 0
          : Math.sin(elapsed * n.driftFreqX + n.phaseX) * n.driftAmpX;
        const driftY = prefersReduced
          ? 0
          : Math.cos(elapsed * n.driftFreqY + n.phaseY) * n.driftAmpY;

        const sx = -padX + n.x * worldW + driftX + mouseOffsetX;
        const rawY = n.y * worldH - scrollShift + driftY + mouseOffsetY;
        const sy = ((rawY % worldH) + worldH) % worldH - (worldH - height) * 0.5;
        return { x: sx, y: sy };
      });

      const [lr, lg, lb] = pal.lineColor;
      ctx.lineWidth = cfg.lineWidth;

      for (let i = 0; i < data.synapses.length; i++) {
        const syn = data.synapses[i];
        const pa = coords[syn.a];
        const pb = coords[syn.b];
        if (Math.abs(pa.y - pb.y) > worldH * 0.42) continue;

        const midX = (pa.x + pb.x) * 0.5;
        const midY = (pa.y + pb.y) * 0.5;
        const dx = pb.x - pa.x;
        const dy = pb.y - pa.y;
        const ctrlX = midX - dy * syn.curveOffset;
        const ctrlY = midY + dx * syn.curveOffset;

        const alpha = pal.lineAlpha * (0.45 + syn.strength * 0.55);
        ctx.strokeStyle = `rgba(${lr}, ${lg}, ${lb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, pb.x, pb.y);
        ctx.stroke();
      }

      if (!prefersReduced && data.synapses.length > 0) {
        for (const pulse of data.pulses) {
          pulse.progress += pulse.speed * dt;
          if (pulse.progress >= 1) {
            pulse.progress = 0;
            pulse.synapseIdx = Math.floor(data.rand() * data.synapses.length);
            pulse.warm = data.rand() < 0.45;
          }

          const syn = data.synapses[pulse.synapseIdx];
          const pa = coords[syn.a];
          const pb = coords[syn.b];
          if (Math.abs(pa.y - pb.y) > worldH * 0.42) continue;

          const midX = (pa.x + pb.x) * 0.5;
          const midY = (pa.y + pb.y) * 0.5;
          const dx = pb.x - pa.x;
          const dy = pb.y - pa.y;
          const ctrlX = midX - dy * syn.curveOffset;
          const ctrlY = midY + dx * syn.curveOffset;

          const t = pulse.progress;
          const inv = 1 - t;
          const px = inv * inv * pa.x + 2 * inv * t * ctrlX + t * t * pb.x;
          const py = inv * inv * pa.y + 2 * inv * t * ctrlY + t * t * pb.y;

          const envelope = Math.sin(t * Math.PI);
          const [pr, pg, pbCol] = pulse.warm ? pal.warmColor : pal.coolColor;

          ctx.fillStyle = `rgba(${pr}, ${pg}, ${pbCol}, ${(
            Math.min(1, envelope * 0.24 * pal.nodeAlphaBoost)
          ).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, cfg.maxRadius * 2.1, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${pr}, ${pg}, ${pbCol}, ${(
            Math.min(1, envelope * 0.78 * pal.nodeAlphaBoost)
          ).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, cfg.minRadius * 0.95, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < data.neurons.length; i++) {
        const n = data.neurons[i];
        const p = coords[i];
        const [nr, ng, nb] = n.isWarm ? pal.warmColor : pal.coolColor;
        const breathe = prefersReduced
          ? 1
          : 0.85 + 0.15 * Math.sin(elapsed * 0.00055 + n.phaseX * 1.7);
        const alpha = Math.min(1, n.baseAlpha * breathe * pal.nodeAlphaBoost);

        if (n.isHub) {
          ctx.fillStyle = `rgba(${nr}, ${ng}, ${nb}, ${(alpha * 0.22).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, n.radius * 3.0, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${nr}, ${ng}, ${nb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = (now: number) => {
      if (minFrameInterval > 0 && now - lastDrawTime < minFrameInterval) {
        if (!prefersReduced) {
          rafId = window.requestAnimationFrame(render);
        }
        return;
      }

      const dt = Math.min(now - lastTime, 64);
      lastTime = now;
      lastDrawTime = now;

      currentScrollY +=
        (targetScrollY - currentScrollY) * (isPortableTouch ? 0.2 : 0.12);
      if (!isPortableTouch) {
        currentMouseX += (targetMouseX - currentMouseX) * 0.07;
        currentMouseY += (targetMouseY - currentMouseY) * 0.07;
      }

      const palettes = getActivePalettes();
      const elapsed = prefersReduced ? 0 : now - startTime;

      if (isPortableTouch) {
        // 1) Pure GPU translate3d parallax on the pre-rendered blurred far plane (zero redraw!)
        const farShift =
          (((currentScrollY * planes[0].cfg.scrollFactor) % worldH) + worldH) %
          worldH;
        farCanvas.style.transform = `translate3d(0, ${(-farShift).toFixed(1)}px, 0)`;

        // 2) Crisp near live neural plane at 30fps
        drawLivePlane(nearCtx, planes[2].cfg, palettes[2], planes[2].data, elapsed, dt);
      } else {
        const desktopCtxs = [farCtx, midCtx!, nearCtx];
        planes.forEach((plane, idx) => {
          drawLivePlane(
            desktopCtxs[idx],
            plane.cfg,
            palettes[idx],
            plane.data,
            elapsed,
            dt
          );
        });
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const observer = new MutationObserver(() => {
      if (isPortableTouch) {
        drawStaticMobileFarPlane();
      }
      if (prefersReduced) {
        render(performance.now());
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    rafId = window.requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      if (!isPortableTouch) {
        window.removeEventListener("mousemove", onMouseMove);
      }
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="weightless-backdrop pointer-events-none fixed inset-0 -z-20 block overflow-hidden select-none"
    >
      {/* Theme-adapted atmospheric base gradient */}
      <div className="weightless-base absolute inset-0" />

      {/* Depth-of-Field Plane 1: Far defocused neural field (static GPU-parallaxed on mobile) */}
      <canvas
        ref={farCanvasRef}
        className="weightless-plexus-canvas weightless-dof-far absolute top-0 left-0 h-full w-full"
      />

      {/* Depth-of-Field Plane 2: Mid soft-focus cortical network (desktop only) */}
      <canvas
        ref={midCanvasRef}
        className="weightless-plexus-canvas weightless-dof-mid absolute inset-0 h-full w-full"
      />

      {/* Depth-of-Field Plane 3: Near razor-sharp focal filaments */}
      <canvas
        ref={nearCanvasRef}
        className="weightless-plexus-canvas weightless-dof-near absolute inset-0 h-full w-full"
      />
    </div>
  );
}
