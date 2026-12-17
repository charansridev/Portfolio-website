import { SpecialText } from "@/components/special-text";
import { HighlightedText } from "@/components/highlighted-text";

const HERO_BIO_LINES = [
  ["| B.Tech CSE 2nd Year Student", "from NIAT Takshashila University\u00A0|"],
  ["| Agentic AI &", "MERN Developer\u00A0|"],
  ["| Architecting autonomous", "AI Agents and workflow\u00A0|"],
  ["| Trying to solve Realworld", "Problems with Software\u00A0|"],
];

export default function Hero() {
  return (
    <section
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center py-12 px-6 md:px-16 lg:px-24 border-b border-white/10"
      id="init"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 w-full max-w-6xl mx-auto">
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start relative order-2 lg:order-1">
          <div className="relative w-full max-w-[480px] lg:max-w-[520px] -mt-6 lg:-mt-16">
            <img
              src="/nothing_hero_portrait_nobg.png"
              alt="Charan Sri Dev - Nothing Theme Portrait"
              className="w-full h-auto block object-cover grayscale contrast-125 filter relative z-10"
            />
          </div>
        </div>

        <div className="w-full lg:w-1/2 space-y-8 order-1 lg:order-2">
          <div className="flex items-center gap-3"></div>
          <h1 className="font-headline-xl text-[64px] md:text-[100px] xl:text-[120px] text-white leading-none uppercase dot-matrix tracking-tighter">
            Charan
            <br />
            <HighlightedText from="left" delay={0.3}>
              Sri
            </HighlightedText>{" "}
            Dev.
          </h1>
          <div className="flex flex-col gap-1.5 text-sm md:text-[15px] text-white/80 max-w-2xl">
            {HERO_BIO_LINES.map(([firstHalf, secondHalf]) => (
              <p key={firstHalf} className="leading-relaxed">
                <SpecialText
                  speed={8}
                  className="!inline !h-auto !leading-relaxed"
                >
                  {firstHalf}
                </SpecialText>{" "}
                <SpecialText
                  speed={8}
                  className="!inline !h-auto !leading-relaxed"
                >
                  {secondHalf}
                </SpecialText>
              </p>
            ))}
          </div>
        </div>
      </div>
      {/* Structural Grid Lines Decor */}
      <div className="absolute right-32 bottom-0 w-px h-32 bg-white/10 hidden md:block"></div>
    </section>
  );
}
