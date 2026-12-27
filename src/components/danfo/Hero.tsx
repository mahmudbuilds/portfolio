import { useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { ArrowDown, Pause, Play } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { useLagosTime } from "../../hooks/useLagosTime";
import { CopyEmail } from "./CopyEmail";
import { DanfoBus } from "./DanfoBus";
import { LagosScene } from "./LagosScene";
import { SKIES, skyForTime, type Sky } from "./skies";
import { useHorn } from "./useHorn";

export function Hero() {
  const time = useLagosTime();
  const [chosenSky, setChosenSky] = useState<Sky | null>(null);
  const [parked, setParked] = useState(false);
  const [honking, setHonking] = useState(false);
  const bus = useAnimationControls();
  const honk = useHorn();
  const sky = chosenSky ?? skyForTime(time);

  const handleHonk = () => {
    honk();
    setHonking(true);
    window.setTimeout(() => setHonking(false), 900);
    void bus.start({ y: [0, -22, 0, -8, 0], rotate: [0, -1.5, 0.8, 0, 0], transition: { duration: 0.6 } });
  };

  return (
    <section id="top" data-sky={sky} data-parked={parked} className="relative flex flex-col min-h-[100svh] bg-sun-ink [--bus:min(88vw,52svh)] sm:[--bus:clamp(360px,min(50vw,80svh),820px)]">
      <div className="relative flex-1 flex flex-col">
        <LagosScene />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-[104px] sm:pt-[116px] text-[color:var(--hero-ink)]">
          <h1 className="font-display leading-[1.02] text-[clamp(2.05rem,5.7vw,5.6rem)] max-w-[17em]">
            {plainBio.headline}
          </h1>
          <p className="mt-5 sm:mt-6 text-lg sm:text-xl leading-snug font-medium max-w-[36ch]">
            I'm Mahmud Tella. {plainBio.intro}
          </p>
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 h-13 px-6 rounded-full bg-sun-ink text-white text-base font-semibold hover:bg-sun hover:text-sun-ink transition-colors"
            >
              See the work
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
            <CopyEmail className="h-13 px-6 rounded-full bg-white text-sun-ink text-base font-semibold hover:bg-sun transition-colors cursor-pointer">
              {(copied) => (copied ? "Email copied" : "Copy my email")}
            </CopyEmail>
          </div>
        </div>

        {/* The bus stands on the deck, over the bottom of the scene */}
        <div className="relative mt-auto">
          {/* Room for the bus, so it never covers the copy on short screens */}
          <div aria-hidden="true" className="h-[calc(var(--bus)*0.7-60px)] sm:h-[calc(var(--bus)*0.7-270px)]" />
          <div className="deck-rail" aria-hidden="true" />
          <div className="deck-road h-[84px] sm:h-[104px]" aria-hidden="true">
            <div className="deck-lane" />
          </div>
          <div className="bus-arrive absolute z-10 bottom-[34px] sm:bottom-[44px] right-[4vw] lg:right-[7vw] w-[var(--bus)]">
            <motion.button
              type="button"
              onClick={handleHonk}
              animate={bus}
              aria-label="Honk the danfo's horn"
              className="block w-full cursor-pointer origin-bottom"
            >
              <DanfoBus className="block w-full h-auto overflow-visible" />
            </motion.button>
            <AnimatePresence>
              {honking && (
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.4, opacity: 0, rotate: -10 }}
                  animate={{ scale: 1, opacity: 1, rotate: -6 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-0 top-[18%] origin-bottom-left font-display text-xl sm:text-3xl px-4 py-2 bg-white text-sun-ink rounded-2xl"
                >
                  Beep beep!
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="relative z-10 bg-sun-ink text-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
          <p className="font-medium">
            {plainBio.availability}. {plainBio.location}.
          </p>
          <div className="flex items-center gap-1 -mx-3 sm:mx-0">
            <span className="hidden md:inline mr-3 text-white/75 tnum">Lagos time {time ?? "--:--"}</span>
            <div role="group" aria-label="Time of day in the scene" className="flex">
              {SKIES.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={sky === option.id}
                  onClick={() => setChosenSky(option.id)}
                  className={`h-11 px-3 rounded-full cursor-pointer transition-colors ${
                    sky === option.id ? "bg-sun text-sun-ink font-semibold" : "text-white/80 hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setParked((value) => !value)}
              aria-label={parked ? "Start the bus" : "Stop the bus"}
              className="grid place-items-center w-11 h-11 rounded-full text-white/80 hover:text-white cursor-pointer motion-reduce:hidden"
            >
              {parked ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
