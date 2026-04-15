import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  decay: number;
  gravity: number;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number; alpha: number }[];
}

const COLORS = [
  "#FFD700", "#FF6B9D", "#00D4FF", "#FF4500",
  "#7B68EE", "#00FF7F", "#FF69B4", "#FFA500",
  "#ADFF2F", "#FF1493", "#00BFFF", "#FFE4B5",
];

const Fireworks = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let animId: number;
    let particles: Particle[] = [];
    let rockets: Rocket[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnRocket = () => {
      const x = Math.random() * canvas.width;
      rockets.push({
        x,
        y: canvas.height,
        vy: -(6 + Math.random() * 4),
        targetY: canvas.height * (0.1 + Math.random() * 0.4),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        trail: [],
      });
    };

    const explode = (x: number, y: number, color: string) => {
      const count = 60 + Math.floor(Math.random() * 40);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 2 + Math.random() * 4;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: Math.random() > 0.3 ? color : COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 1.5 + Math.random() * 2,
          decay: 0.012 + Math.random() * 0.01,
          gravity: 0.03,
        });
      }
    };

    const loop = () => {
      ctx.fillStyle = "rgba(10, 14, 26, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y, alpha: 1 });
        if (r.trail.length > 8) r.trail.shift();
        r.y += r.vy;
        r.x += Math.sin(r.y * 0.02) * 0.5;

        // Draw trail
        for (const t of r.trail) {
          ctx.beginPath();
          ctx.arc(t.x, t.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,220,150,${t.alpha})`;
          ctx.fill();
          t.alpha -= 0.12;
        }

        if (r.y <= r.targetY) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.alpha -= p.decay;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, "0");
        ctx.fill();

        if (p.alpha <= 0) particles.splice(i, 1);
      }

      animId = requestAnimationFrame(loop);
    };

    loop();

    // Spawn rockets continuously
    const interval = setInterval(() => {
      const count = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        setTimeout(() => spawnRocket(), Math.random() * 400);
      }
    }, 600);

    // Click to spawn extra fireworks
    const handleClick = (e: MouseEvent) => {
      explode(e.clientX, e.clientY, COLORS[Math.floor(Math.random() * COLORS.length)]);
    };
    canvas.addEventListener("click", handleClick);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(interval);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-auto"
      style={{ background: "transparent" }}
    />
  );
};

export default Fireworks;
