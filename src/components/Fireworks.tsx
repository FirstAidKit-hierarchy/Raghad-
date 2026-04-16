import { memo, useEffect, useRef } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface Particle {
  alpha: number;
  color: string;
  decay: number;
  gravity: number;
  size: number;
  vx: number;
  vy: number;
  x: number;
  y: number;
}

interface Rocket {
  color: string;
  trail: { alpha: number; x: number; y: number }[];
  targetY: number;
  vy: number;
  x: number;
  y: number;
}

const COLORS = [
  "#FFD700",
  "#FF6B9D",
  "#00D4FF",
  "#FF4500",
  "#7B68EE",
  "#00FF7F",
  "#FF69B4",
  "#FFA500",
  "#ADFF2F",
  "#FF1493",
  "#00BFFF",
  "#FFE4B5",
];

const LAUNCH_INTERVAL_MS = 900;
const MAX_PARTICLES = 320;
const MAX_ROCKETS = 6;
const PARTICLE_COUNT_RANGE = 24;
const PARTICLE_COUNT_START = 36;

const Fireworks = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    let animationFrameId = 0;
    let launchIntervalId = 0;
    const delayedLaunchIds = new Set<number>();
    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const clearDelayedLaunches = () => {
      delayedLaunchIds.forEach((id) => window.clearTimeout(id));
      delayedLaunchIds.clear();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnRocket = () => {
      if (rockets.length >= MAX_ROCKETS) {
        return;
      }

      rockets.push({
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        targetY: canvas.clientHeight * (0.14 + Math.random() * 0.32),
        trail: [],
        vy: -(4.8 + Math.random() * 2.2),
        x: Math.random() * canvas.clientWidth,
        y: canvas.clientHeight,
      });
    };

    const explode = (x: number, y: number, color: string) => {
      const particleCount = PARTICLE_COUNT_START + Math.floor(Math.random() * PARTICLE_COUNT_RANGE);

      for (let index = 0; index < particleCount; index += 1) {
        const angle = (Math.PI * 2 * index) / particleCount + Math.random() * 0.18;
        const speed = 1.8 + Math.random() * 2.8;

        particles.push({
          alpha: 1,
          color: Math.random() > 0.3 ? color : COLORS[Math.floor(Math.random() * COLORS.length)],
          decay: 0.015 + Math.random() * 0.009,
          gravity: 0.028,
          size: 1.4 + Math.random() * 1.7,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          x,
          y,
        });
      }

      if (particles.length > MAX_PARTICLES) {
        particles.splice(0, particles.length - MAX_PARTICLES);
      }
    };

    const scheduleLaunchBurst = () => {
      if (document.hidden) {
        return;
      }

      const burstSize = 1 + Math.floor(Math.random() * 2);
      for (let index = 0; index < burstSize; index += 1) {
        const timeoutId = window.setTimeout(() => {
          delayedLaunchIds.delete(timeoutId);
          spawnRocket();
        }, Math.random() * 220);

        delayedLaunchIds.add(timeoutId);
      }
    };

    const renderFrame = () => {
      if (document.hidden) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
        return;
      }

      context.fillStyle = "rgba(10, 14, 26, 0.16)";
      context.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      for (let index = rockets.length - 1; index >= 0; index -= 1) {
        const rocket = rockets[index];
        rocket.trail.push({ alpha: 1, x: rocket.x, y: rocket.y });
        if (rocket.trail.length > 7) {
          rocket.trail.shift();
        }

        rocket.y += rocket.vy;
        rocket.x += Math.sin(rocket.y * 0.02) * 0.45;

        rocket.trail.forEach((trailPoint) => {
          context.beginPath();
          context.arc(trailPoint.x, trailPoint.y, 1.4, 0, Math.PI * 2);
          context.fillStyle = `rgba(255, 220, 150, ${trailPoint.alpha})`;
          context.fill();
          trailPoint.alpha = Math.max(trailPoint.alpha - 0.14, 0);
        });

        if (rocket.y <= rocket.targetY) {
          explode(rocket.x, rocket.y, rocket.color);
          rockets.splice(index, 1);
        }
      }

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];

        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.99;
        particle.vy += particle.gravity;
        particle.alpha -= particle.decay;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fillStyle = `${particle.color}${Math.round(Math.max(particle.alpha, 0) * 255)
          .toString(16)
          .padStart(2, "0")}`;
        context.fill();

        if (particle.alpha <= 0) {
          particles.splice(index, 1);
        }
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearDelayedLaunches();
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    scheduleLaunchBurst();
    launchIntervalId = window.setInterval(scheduleLaunchBurst, LAUNCH_INTERVAL_MS);
    animationFrameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.clearInterval(launchIntervalId);
      clearDelayedLaunches();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return <canvas ref={canvasRef} aria-hidden className="fixed inset-0 z-0 pointer-events-none" />;
};

export default memo(Fireworks);
