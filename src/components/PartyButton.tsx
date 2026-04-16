import { useEffect, useRef, useState } from "react";

interface PartyButtonProps {
  onClick?: () => void;
}

const CLICK_ANIMATION_MS = 600;

const PartyButton = ({ onClick }: PartyButtonProps) => {
  const [clicked, setClicked] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const resetTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current !== null) {
        window.clearTimeout(resetTimeoutRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    if (resetTimeoutRef.current !== null) {
      window.clearTimeout(resetTimeoutRef.current);
    }

    setClicked(true);
    setShowMessage(true);
    onClick?.();

    resetTimeoutRef.current = window.setTimeout(() => {
      setClicked(false);
    }, CLICK_ANIMATION_MS);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <button
        onClick={handleClick}
        className={`relative px-12 py-6 rounded-2xl font-display font-bold text-xl md:text-2xl
          bg-gradient-gold text-primary-foreground
          glow-gold hover:scale-110 active:scale-95
          transition-all duration-300 cursor-pointer
          ${clicked ? "animate-shake" : ""}
        `}
      >
        <span className="relative z-10">🎆 Make a Wish / تمنّي أمنية 🎆</span>
      </button>

      {showMessage && (
        <div className="max-w-lg space-y-3 text-center animate-bounce-in">
          <p className="text-3xl md:text-5xl font-display font-black text-gradient-gold">
            29 never looked so 25
          </p>
          <p className="text-2xl md:text-4xl font-arabic font-bold text-gradient-party" dir="rtl">
            ٢٩ فصل جميل يضيف لك أكثر
          </p>
          <div className="mt-4 text-4xl">🎂🎉🥳🎊🎈</div>
        </div>
      )}
    </div>
  );
};

export default PartyButton;
