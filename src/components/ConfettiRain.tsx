import { useMemo } from "react";

const COLORS = [
  "bg-party-gold", "bg-party-pink", "bg-party-blue",
  "bg-party-purple", "bg-party-green", "bg-party-orange",
];

const ConfettiRain = ({ count = 50 }: { count?: number }) => {
  const pieces = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 4 + Math.random() * 6,
      size: 6 + Math.random() * 8,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * 360,
    })), [count]);

  return (
    <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className={`absolute animate-confetti-fall ${p.color}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.6,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export default ConfettiRain;
