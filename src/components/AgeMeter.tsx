import { useEffect, useRef, useState } from "react";

const DEFAULT_AGE = 29;
const SECRET_AGE = 25;
const GLITCH_SEQUENCE = [29, 28, 27, 26, 25];
const GLITCH_STEP_MS = 100;
const HOLD_SECRET_AGE_MS = 1500;
const NEXT_CYCLE_MS = 4000;

const AgeMeter = () => {
  const [displayAge, setDisplayAge] = useState(DEFAULT_AGE);
  const [isGlitching, setIsGlitching] = useState(false);
  const timeoutsRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const clearTimers = () => {
      timeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
      timeoutsRef.current.clear();
    };

    const scheduleTimeout = (callback: () => void, delay: number) => {
      const timeoutId = window.setTimeout(() => {
        timeoutsRef.current.delete(timeoutId);
        callback();
      }, delay);

      timeoutsRef.current.add(timeoutId);
    };

    const scheduleCycle = () => {
      scheduleTimeout(() => {
        setIsGlitching(true);

        GLITCH_SEQUENCE.forEach((age, index) => {
          scheduleTimeout(() => {
            setDisplayAge(age);
          }, index * GLITCH_STEP_MS);
        });

        scheduleTimeout(() => {
          setDisplayAge(DEFAULT_AGE);
          setIsGlitching(false);
          scheduleCycle();
        }, GLITCH_SEQUENCE.length * GLITCH_STEP_MS + HOLD_SECRET_AGE_MS);
      }, NEXT_CYCLE_MS);
    };

    scheduleCycle();

    return clearTimers;
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-lg font-body text-muted-foreground">Age Meter / عدّاد العمر</p>
      <div className="relative">
        <div
          className={`text-8xl md:text-9xl font-display font-black transition-all duration-100 ${
            isGlitching ? "text-gradient-party animate-shake" : "text-gradient-gold"
          }`}
        >
          {displayAge}
        </div>
        {displayAge === SECRET_AGE && (
          <span className="absolute -top-4 -right-8 text-2xl animate-bounce-in">✨</span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <div
          className={`h-3 w-3 rounded-full animate-pulse-glow ${
            displayAge === SECRET_AGE ? "bg-party-green" : "bg-party-gold"
          }`}
        />
        <span className="text-sm font-arabic text-muted-foreground">
          {displayAge === SECRET_AGE ? "الحين صح ✓" : "غلط..."}
        </span>
      </div>
    </div>
  );
};

export default AgeMeter;
