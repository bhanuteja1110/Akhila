"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  hueColor: string;
  style: "willow" | "peony" | "crackle";
  trail: TrailPoint[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  gravity: number;
  drag: number;
  radius: number;
  color: string;
  twinkle: boolean;
  crackleAt?: number;
  trail: TrailPoint[];
}

interface FlashBloom {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  color: string;
}

// Curated luxury palette matching midnight, champagne gold, dusty rose, warm amber & pearl ivory
const PALETTES = [
  ["#F4DFB8", "#D8C5A5", "#FFF6E5", "#E8B979"], // Champagne Gold & Warm Ivory
  ["#E8B0B8", "#C9959C", "#F6D9DD", "#D8C5A5"], // Dusty Rose & Blush Gold
  ["#F8E5C2", "#E6B88A", "#F4EEE8", "#D9A4AE"], // Rose-Champagne Celebration
] as const;

const MAX_SPARKS = 440;

export function FireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const blooms: FlashBloom[] = [];
    const timers: number[] = [];

    const styles: Rocket["style"][] = ["willow", "peony", "crackle"];
    let styleIndex = 0;

    const launchRocket = (preferredXRatio?: number, preferredYRatio?: number) => {
      const xRatio =
        preferredXRatio ?? 0.16 + Math.random() * 0.68;
      const yRatio =
        preferredYRatio ?? 0.16 + Math.random() * 0.32;
      const startX = width * xRatio;
      const startY = height + 12;
      const targetY = height * yRatio;
      const distance = Math.max(180, startY - targetY);
      const speed = Math.sqrt(2 * 0.14 * distance) * (0.96 + Math.random() * 0.08);
      const style = styles[styleIndex % styles.length];
      styleIndex += 1;

      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      rockets.push({
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 1.3,
        vy: -speed,
        targetY,
        hueColor: palette[0],
        style,
        trail: [],
      });
    };

    const explode = (rocket: Rocket) => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];

      // Luminous sky flash bloom at burst origin
      blooms.push({
        x: rocket.x,
        y: rocket.y,
        radius: Math.min(width, height) * (0.18 + Math.random() * 0.08),
        alpha: 0.34,
        color: palette[0],
      });

      const availableBudget = Math.max(0, MAX_SPARKS - sparks.length);
      if (availableBudget < 16) return;

      const baseCount =
        rocket.style === "willow"
          ? 64
          : rocket.style === "peony"
          ? 70
          : 56;
      const count = Math.min(baseCount, availableBudget);

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const isInnerRing = rocket.style === "peony" && i % 3 === 0;
        const speedBase = isInnerRing
          ? 1.7 + Math.random() * 1.4
          : rocket.style === "willow"
          ? 2.2 + Math.random() * 3.4
          : 2.6 + Math.random() * 3.8;
        const scaleFactor = Math.min(1.05, Math.max(0.72, width / 960));
        const speed = speedBase * scaleFactor;

        const color = isInnerRing
          ? "#FFF6E5"
          : palette[i % palette.length];

        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay:
            rocket.style === "willow"
              ? 0.0085 + Math.random() * 0.006
              : 0.012 + Math.random() * 0.009,
          gravity: rocket.style === "willow" ? 0.055 : 0.036,
          drag: rocket.style === "willow" ? 0.972 : 0.962,
          radius: isInnerRing
            ? 1.5 + Math.random() * 0.9
            : 1.4 + Math.random() * 1.5,
          color,
          twinkle: rocket.style === "crackle" || Math.random() < 0.35,
          crackleAt:
            rocket.style === "crackle" && Math.random() < 0.24
              ? 0.3 + Math.random() * 0.2
              : undefined,
          trail: [],
        });
      }
    };

    // Grand opening salvo right as the celebration begins
    launchRocket(0.5, 0.24);
    timers.push(window.setTimeout(() => launchRocket(0.26, 0.3), 240));
    timers.push(window.setTimeout(() => launchRocket(0.74, 0.28), 480));
    timers.push(window.setTimeout(() => launchRocket(0.38, 0.2), 900));
    timers.push(window.setTimeout(() => launchRocket(0.64, 0.22), 1180));

    // Ongoing celebratory crackers rhythm
    const scheduleNextWave = () => {
      const delay = 620 + Math.random() * 680;
      const id = window.setTimeout(() => {
        launchRocket();
        if (Math.random() < 0.32) {
          timers.push(window.setTimeout(() => launchRocket(), 210));
        }
        scheduleNextWave();
      }, delay);
      timers.push(id);
    };
    timers.push(window.setTimeout(scheduleNextWave, 1500));

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.2);
      lastTime = now;

      // Translucent velvet fade preserves smooth glowing trails without muddying dark canvas
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";

      // Draw sky flash blooms
      for (let i = blooms.length - 1; i >= 0; i--) {
        const bloom = blooms[i];
        bloom.alpha -= 0.022 * dt;
        if (bloom.alpha <= 0) {
          blooms.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(
          bloom.x,
          bloom.y,
          0,
          bloom.x,
          bloom.y,
          bloom.radius
        );
        grad.addColorStop(0, `rgba(248, 229, 194, ${bloom.alpha * 0.65})`);
        grad.addColorStop(0.45, `rgba(201, 149, 156, ${bloom.alpha * 0.28})`);
        grad.addColorStop(1, "rgba(20, 17, 22, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bloom.x, bloom.y, bloom.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update and draw ascending rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 0.14 * dt;

        // Draw golden comet tail
        if (r.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let j = 1; j < r.trail.length; j++) {
            ctx.lineTo(r.trail[j].x, r.trail[j].y);
          }
          ctx.strokeStyle = "rgba(244, 223, 184, 0.72)";
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Glowing rocket head
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = "#FFF6E5";
        ctx.fill();

        if (r.vy >= -0.6 || r.y <= r.targetY) {
          explode(r);
          rockets.splice(i, 1);
        }
      }

      // Update and draw firework sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 6) s.trail.shift();

        const dragFactor = Math.pow(s.drag, dt);
        s.vx *= dragFactor;
        s.vy = s.vy * dragFactor + s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.alpha -= s.decay * dt;

        // Secondary crackle micro-burst
        if (
          s.crackleAt !== undefined &&
          s.alpha <= s.crackleAt &&
          sparks.length < MAX_SPARKS - 4
        ) {
          s.crackleAt = undefined;
          for (let k = 0; k < 4; k++) {
            const a = Math.random() * Math.PI * 2;
            const spd = 0.7 + Math.random() * 1.1;
            sparks.push({
              x: s.x,
              y: s.y,
              vx: Math.cos(a) * spd,
              vy: Math.sin(a) * spd,
              alpha: 0.85,
              decay: 0.032 + Math.random() * 0.02,
              gravity: 0.02,
              drag: 0.94,
              radius: 1.1,
              color: "#FFF6E5",
              twinkle: true,
              trail: [],
            });
          }
        }

        if (s.alpha <= 0.01) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker =
          s.twinkle && Math.random() < 0.25
            ? 0.45 + Math.random() * 0.55
            : 1;
        const effectiveAlpha = Math.max(0, Math.min(1, s.alpha * flicker));

        // Spark tail
        if (s.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let j = 1; j < s.trail.length; j++) {
            ctx.lineTo(s.trail[j].x, s.trail[j].y);
          }
          ctx.globalAlpha = effectiveAlpha * 0.55;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = Math.max(0.8, s.radius * 0.85);
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Bright glowing tip
        ctx.globalAlpha = effectiveAlpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      for (const t of timers) {
        window.clearTimeout(t);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] h-full w-full"
    />
  );
}
