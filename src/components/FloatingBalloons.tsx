import { useMemo } from "react";

const BALLOON_COLORS = [
  "from-party-gold to-party-orange",
  "from-party-pink to-secondary",
  "from-party-blue to-party-purple",
  "from-party-green to-accent",
  "from-party-purple to-party-pink",
];

const FloatingBalloons = ({ count = 12 }: { count?: number }) => {
  const balloons = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 12 + Math.random() * 10,
      size: 30 + Math.random() * 25,
      color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
    })), [count]);

  return (
    <div className="fixed inset-0 z-[5] pointer-events-none overflow-hidden">
      {balloons.map((b) => (
        <div
          key={b.id}
          className="absolute animate-float-up"
          style={{
            left: `${b.left}%`,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
            bottom: "-10%",
          }}
        >
          <div
            className={`bg-gradient-to-t ${b.color} rounded-full opacity-70`}
            style={{ width: b.size, height: b.size * 1.3 }}
          />
          <div className="w-px h-8 bg-foreground/20 mx-auto" />
        </div>
      ))}
    </div>
  );
};

export default FloatingBalloons;
