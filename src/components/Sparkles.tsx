import { useMemo } from "react";

const Sparkles = ({ count = 20 }: { count?: number }) => {
  const sparkles = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      size: 4 + Math.random() * 8,
    })), [count]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute animate-sparkle text-primary"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            animationDelay: `${s.delay}s`,
            fontSize: s.size,
          }}
        >
          ✦
        </div>
      ))}
    </div>
  );
};

export default Sparkles;
