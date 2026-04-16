import { memo, useMemo } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

const Sparkles = ({ count = 20 }: { count?: number }) => {
  const prefersReducedMotion = useReducedMotion();
  const sparkleCount = prefersReducedMotion ? Math.ceil(count / 2) : count;
  const sparkles = useMemo(
    () =>
      Array.from({ length: sparkleCount }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        size: 4 + Math.random() * 8,
      })),
    [sparkleCount],
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute text-primary animate-sparkle"
          style={{
            top: `${sparkle.top}%`,
            left: `${sparkle.left}%`,
            animationDelay: `${sparkle.delay}s`,
            fontSize: sparkle.size,
          }}
        >
          ✦
        </div>
      ))}
    </div>
  );
};

export default memo(Sparkles);
