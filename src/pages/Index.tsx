import AgeMeter from "@/components/AgeMeter";
import ConfettiRain from "@/components/ConfettiRain";
import Fireworks from "@/components/Fireworks";
import FloatingBalloons from "@/components/FloatingBalloons";
import PartyButton from "@/components/PartyButton";
import Sparkles from "@/components/Sparkles";

type BilingualCopy = {
  ar: string;
  en: string;
};

const INTRO_LINES: BilingualCopy[] = [
  {
    en: "Today is all about your smile, your joy, and the lovely energy you bring everywhere.",
    ar: "اليوم كله لك، لابتسامتك، وفرحتك، وللطاقة الجميلة اللي تضيفينها في كل مكان.",
  },
  {
    en: "29 is not just a number. It is another graceful chapter of you being wonderful.",
    ar: "٢٩ مو مجرد رقم، هو فصل جديد من جمالك وهدوءك وحضورك.",
  },
  {
    en: "You still carry the same soft, youthful glow.",
    ar: "وللحين فيك نفس الروح الحلوة والملامح اللي كلها حياة.",
  },
];

const COMPLIMENT_LINES: BilingualCopy[] = [
  {
    en: "You have the kind of presence that makes any place softer and brighter.",
    ar: "عندك حضور يخلي أي مكان ألطف وأجمل.",
  },
  {
    en: "Your beauty is not only in how you look, but in how warm and lovely you are.",
    ar: "جمالك مو بس في شكلك، جمالك أيضًا في روحك ولطفك.",
  },
  {
    en: "29 suits you beautifully: calm, elegant, and full of charm.",
    ar: "٢٩ مناسبة لك جدًا: هدوء وأناقة وجاذبية.",
  },
  {
    en: "May this year be gentle on your heart and full of moments that make you smile.",
    ar: "يارب تكون هالسنة لطيفة على قلبك ومليانة لحظات تفرحك.",
  },
];

const CELEBRATION_EMOJIS = ["🎂", "🎈", "🎁", "🍰", "🪩", "🌷", "🎊", "🎉", "✨"];

const BilingualLine = ({ en, ar }: BilingualCopy) => (
  <div className="space-y-1 text-center">
    <p className="text-lg text-foreground md:text-xl font-body">{en}</p>
    <p className="text-lg text-foreground/80 md:text-xl font-arabic" dir="rtl">
      {ar}
    </p>
  </div>
);

const SectionHeading = ({ en, ar, accentClass }: BilingualCopy & { accentClass: string }) => (
  <div className="space-y-2">
    <h2 className={`text-3xl md:text-5xl font-display font-bold ${accentClass}`}>{en}</h2>
    <p className={`text-2xl md:text-3xl font-arabic font-semibold ${accentClass}`} dir="rtl">
      {ar}
    </p>
  </div>
);

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <Fireworks />
      <ConfettiRain count={36} />
      <FloatingBalloons count={10} />

      <div className="relative z-20 pointer-events-none">
        <section className="flex min-h-screen flex-col items-center justify-center px-4 py-20 text-center">
          <Sparkles count={20} />
          <div className="max-w-4xl space-y-6 pointer-events-auto">
            <div className="mb-4 text-6xl">🎂</div>
            <h1 className="text-5xl leading-tight md:text-8xl lg:text-9xl font-display font-black text-gradient-gold">
              Happy 29th, Raghad
            </h1>
            <p className="text-3xl md:text-5xl lg:text-6xl font-arabic font-bold text-gradient-party" dir="rtl">
              رغد، عيد ميلاد سعيد يا جميلة
            </p>
            <div className="w-32 h-px mx-auto opacity-60 bg-gradient-party" />
            <p className="text-xl md:text-2xl text-foreground/70 font-body">29 looks very graceful on you</p>
            <p className="text-xl md:text-2xl text-foreground/60 font-arabic" dir="rtl">
              الـ ٢٩ لايقة عليك مرة
            </p>
            <div className="mt-6 text-4xl">🎆🎇🎆🎇🎆</div>
          </div>
        </section>

        <section className="px-4 py-20">
          <div className="max-w-3xl mx-auto space-y-10 text-center pointer-events-auto">
            <SectionHeading
              en="A Little Birthday Note"
              ar="رسالة بسيطة في يوم ميلادك"
              accentClass="text-gradient-gold"
            />

            <div className="grid gap-6">
              {INTRO_LINES.map((line) => (
                <div
                  key={line.en}
                  className="p-6 border rounded-2xl border-border/30 bg-card/50 backdrop-blur-sm"
                >
                  <BilingualLine {...line} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20">
          <div className="max-w-2xl mx-auto text-center pointer-events-auto">
            <AgeMeter />
          </div>
        </section>

        <section className="px-4 py-20">
          <div className="max-w-3xl mx-auto space-y-10 text-center pointer-events-auto">
            <SectionHeading
              en="For Raghad, With Love"
              ar="لرغد، بكل المحبة"
              accentClass="text-secondary"
            />

            <div className="grid gap-4">
              {COMPLIMENT_LINES.map((line) => (
                <div
                  key={line.en}
                  className="p-5 transition-colors border rounded-2xl border-secondary/20 bg-card/40 backdrop-blur-sm hover:border-secondary/50"
                >
                  <BilingualLine {...line} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative px-4 py-20">
          <Sparkles count={16} />
          <div className="max-w-3xl mx-auto space-y-8 text-center pointer-events-auto">
            <div className="text-6xl md:text-8xl">🎉🥳🎊🎈🎂🍰🎁🪩</div>
            <h2 className="text-3xl md:text-5xl font-display font-black text-gradient-party">
              Celebrate Her Beautiful Day
            </h2>
            <p className="text-2xl md:text-4xl font-arabic font-bold text-primary" dir="rtl">
              خلّوا يومها حلو
            </p>
            <p className="text-lg md:text-2xl text-foreground/70 font-body">
              cake, sparkle, soft joy, and all the love she deserves
            </p>
            <div className="text-5xl md:text-7xl animate-pulse-glow">🎆🎇🎆🎇🎆🎇🎆</div>
            <div className="grid max-w-md grid-cols-3 gap-4 mx-auto">
              {CELEBRATION_EMOJIS.map((emoji, index) => (
                <div
                  key={emoji}
                  className="text-4xl md:text-5xl animate-bounce-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-32">
          <div className="max-w-3xl mx-auto space-y-12 text-center pointer-events-auto">
            <SectionHeading
              en="One Last Thing, Raghad..."
              ar="شيء أخير يا رغد..."
              accentClass="text-foreground"
            />

            <div className="space-y-4">
              <BilingualLine
                en="May your birthday be as lovely, sweet, and unforgettable as you are."
                ar="يارب يكون عيد ميلادك بنفس جمالك وحلاك وأثرك الحلو."
              />
              <BilingualLine
                en="Stay happy, stay shining, and stay exactly the wonderful person you are."
                ar="خليك سعيدة، ومشرقة، ودائمًا بنفس الروح الجميلة اللي تعرفينك."
              />
            </div>

            <PartyButton />

            <div className="pt-12 space-y-3">
              <p className="text-sm text-muted-foreground font-body">Made with love, and birthday joy 🎆</p>
              <p className="text-sm text-muted-foreground font-arabic" dir="rtl">
                صُنع بكل حب، وبفرحة عيد ميلاد
              </p>
              <p className="text-sm text-muted-foreground font-body">DESIGNED AND DEPLOYED BY ABDULRAHMAN :)</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
