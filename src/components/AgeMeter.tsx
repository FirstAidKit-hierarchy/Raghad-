import { useEffect, useState } from "react";

const AgeMeter = () => {
  const [displayAge, setDisplayAge] = useState(29);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      let step = 0;
      const glitch = setInterval(() => {
        setDisplayAge(29 - step);
        step++;
        if (step > 4) {
          clearInterval(glitch);
          setDisplayAge(25);
          setTimeout(() => {
            setIsGlitching(false);
            setDisplayAge(29);
          }, 1500);
        }
      }, 100);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-lg font-body text-muted-foreground">Age Meter / عدّاد العمر</p>
      <div className="relative">
        <div className={`text-8xl md:text-9xl font-display font-black transition-all duration-100 ${
          isGlitching ? "text-gradient-party animate-shake" : "text-gradient-gold"
        }`}>
          {displayAge}
        </div>
        {displayAge === 25 && (
          <span className="absolute -top-4 -right-8 text-2xl animate-bounce-in">✨</span>
        )}
      </div>
      <div className="flex gap-2 items-center">
        <div className={`h-3 w-3 rounded-full ${displayAge === 25 ? "bg-party-green" : "bg-party-gold"} animate-pulse-glow`} />
        <span className="text-sm font-arabic text-muted-foreground">
          {displayAge === 25 ? " الحين صح ✓" : "غلط ..."}
        </span>
      </div>
    </div>
  );
};

export default AgeMeter;
