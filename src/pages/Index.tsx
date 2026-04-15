import Fireworks from "@/components/Fireworks";
import ConfettiRain from "@/components/ConfettiRain";
import FloatingBalloons from "@/components/FloatingBalloons";
import Sparkles from "@/components/Sparkles";
import AgeMeter from "@/components/AgeMeter";
import PartyButton from "@/components/PartyButton";

const BilingualLine = ({ en, ar }: { en: string; ar: string }) => (
  <div className="space-y-1 text-center">
    <p className="text-lg md:text-xl font-body text-foreground">{en}</p>
    <p className="text-lg md:text-xl font-arabic text-foreground/80" dir="rtl">
      {ar}
    </p>
  </div>
);

const Index = () => {
  return (
    <div className="relative min-h-screen">
      {/* Background effects */}
      <Fireworks />
      <ConfettiRain count={60} />
      <FloatingBalloons count={15} />

      {/* Content */}
      <div className="relative z-20 pointer-events-none">
        {/* Hero */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-20">
          <Sparkles count={30} />
          <div className="space-y-6 max-w-4xl pointer-events-auto">
            <div className="text-6xl mb-4">🎂</div>
            <h1 className="text-5xl md:text-8xl lg:text-9xl font-display font-black text-gradient-gold leading-tight">
              Happy 29th, Raghad
            </h1>
            <p
              className="text-3xl md:text-5xl lg:text-6xl font-arabic font-bold text-gradient-party"
              dir="rtl"
            >
              رَغَد، عيد ميلاد سعيد يا جميلة
            </p>
            <div className="h-px w-32 mx-auto bg-gradient-party opacity-60" />
            <p className="text-xl md:text-2xl text-foreground/70 font-body">
              29 looks very graceful on you
            </p>
            <p
              className="text-xl md:text-2xl font-arabic text-foreground/60"
              dir="rtl"
            >
              الـ ٢٩ لايقة عليك مرّة
            </p>
            <div className="text-4xl mt-6">🎆🎇🎆🎇🎆</div>
          </div>
        </section>

        {/* Intro */}
        <section className="py-20 px-4">
          <div className="max-w-3xl mx-auto text-center space-y-10 pointer-events-auto">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-gradient-gold">
                A Little Birthday Note
              </h2>
              <p
                className="text-2xl md:text-3xl font-arabic font-semibold text-secondary"
                dir="rtl"
              >
                رسالة بسيطة في يوم ميلادك
              </p>
            </div>

            <div className="grid gap-6">
              <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
                <BilingualLine
                  en="Today is all about your smile, your joy, and the lovely energy you bring everywhere."
                  ar="اليوم كله لك، لابتسامتك، وفرحتك، وللطاقة الجميلة اللي تضيفينها في كل مكان"
                />
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
                <BilingualLine
                  en="29 is not just a number — it is another graceful chapter of you being wonderful."
                  ar="مو ٢٩، أنتي ٢٥ لكن بنسخة أجمل وأرقى"
                />
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
                <BilingualLine
                  en="إou still carry the same soft, youthful glow."
                  ar="بصراحة... لسه فيك نفس الروح الحلوة والملامح اللي كلها حياة"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Age Meter */}
        <section className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center pointer-events-auto">
            <AgeMeter />
          </div>
        </section>

        {/* Sweet compliments */}
        <section className="py-20 px-4">
          <div className="max-w-3xl mx-auto text-center space-y-10 pointer-events-auto">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary">
                For Raghad, With Love
              </h2>
              <p
                className="text-2xl md:text-3xl font-arabic font-semibold text-primary"
                dir="rtl"
              >
                لرغد، بكل المحبة
              </p>
            </div>

            <div className="grid gap-4">
              {[
                {
                  en: "You have the kind of presence that makes any place softer and brighter.",
                  ar: "عندك حضور يخلي أي مكان ألطف وأجمل"
                },
                {
                  en: "Your beauty is not only in how you look, but in how warm and lovely you are.",
                  ar: "جمالك مو بس في شكلك، جمالك أيضًا في روحك ولطفك"
                },
                {
                  en: "29 suits you beautifully — calm, elegant, and full of charm.",
                  ar: "٢٩ مناسبة لك جدًا — هدوء وأناقة وجاذبية"
                },
                {
                  en: "May this year be gentle on your heart and full of moments that make you smile.",
                  ar: "يارب تكون هالسنة لطيفة على قلبك ومليانة لحظات تفرحك"
                },
              ].map((line, i) => (
                <div
                  key={i}
                  className="bg-card/40 backdrop-blur-sm rounded-2xl p-5 border border-secondary/20 hover:border-secondary/50 transition-colors"
                >
                  <BilingualLine en={line.en} ar={line.ar} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Celebration */}
        <section className="py-20 px-4 relative">
          <Sparkles count={25} />
          <div className="max-w-3xl mx-auto text-center space-y-8 pointer-events-auto">
            <div className="text-6xl md:text-8xl">🎉🥳🎊🎈🎂🍰🎁🪅</div>
            <h2 className="text-3xl md:text-5xl font-display font-black text-gradient-party">
              Celebrate Her Beautiful Day
            </h2>
            <p
              className="text-2xl md:text-4xl font-arabic font-bold text-primary"
              dir="rtl"
            >
             خلّوا يومها حلو
            </p>
            <div className="text-lg md:text-2xl text-foreground/70 font-body">
              cake, sparkle, soft joy, and all the love she deserves
            </div>
            <div className="text-5xl md:text-7xl animate-pulse-glow">
              🎆🎇🎆🎇🎆🎇🎆
            </div>
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
              {["🎂", "🎈", "🎁", "🍰", "🪅", "🌷", "🎊", "🎉", "✨"].map((emoji, i) => (
                <div
                  key={i}
                  className="text-4xl md:text-5xl animate-bounce-in"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Section */}
        <section className="py-32 px-4">
          <div className="max-w-3xl mx-auto text-center space-y-12 pointer-events-auto">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
                One Last Thing, Raghad…
              </h2>
              <p
                className="text-2xl md:text-3xl font-arabic font-semibold text-foreground/80"
                dir="rtl"
              >
                شيء أخير يا رغد…
              </p>
            </div>

            <div className="space-y-4">
              <BilingualLine
                en="May your birthday be as lovely, sweet, and unforgettable as you are."
                ar="يارب يكون عيد ميلادك بنفس جمالك وحلاك وأثرِك الحلو"
              />
              <BilingualLine
                en="Stay happy, stay shining, and stay exactly the wonderful person you are."
                ar="خليك سعيدة، ومشرقة، ودايمًا بنفس الروح الجميلة اللي تعرفينك"
              />
            </div>

            <PartyButton />

            <div className="pt-12 space-y-3">
              <p className="text-muted-foreground font-body text-sm">
                Made with love, and birthday joy 🎆
              </p>
              <p className="text-muted-foreground font-arabic text-sm" dir="rtl">
                صُنع بكل حب، وفرحة عيد ميلاد
              </p>
              <p className="text-muted-foreground font-body text-sm">
                DESIGNED AND DEPLOYED BY ABDULRAHMAN :)
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;