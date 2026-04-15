import { useState } from "react";

interface PartyButtonProps {
  onClick?: () => void;
}

const PartyButton = ({ onClick }: PartyButtonProps) => {
  const [clicked, setClicked] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setShowMessage(true);
    onClick?.();
    setTimeout(() => setClicked(false), 600);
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
        <div className="animate-bounce-in text-center space-y-3 max-w-lg">
          <p className="text-3xl md:text-5xl font-display font-black text-gradient-gold">
            29 never looked so 25
          </p>
          <p className="text-2xl md:text-4xl font-arabic font-bold text-gradient-party" dir="rtl">
٢٩ فصل جميل يضيف لك أكثر          </p>
          <div className="text-4xl mt-4">🎂🎉🥳🎊🎈</div>
        </div>
      )}
    </div>
  );
};

export default PartyButton;
