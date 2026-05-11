import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../store/AppContext";
import { SOUNDS } from "../lib/data";
import { TopNav, BottomNav } from "../components/Navigation";
import { Play, Pause } from "lucide-react";
import { VanyaMascot } from "../components/VanyaMascot";

export function SoundsScreen() {
  const [playingId, setPlayingId] = useState<number | null>(null);
  const { speakVanya } = useApp();

  const togglePlay = (id: number, fact: string) => {
    if (playingId === id) {
      setPlayingId(null);
    } else {
      setPlayingId(id);
      speakVanya(fact, 4000);
    }
  };

  // Stop playing when leaving screen
  useEffect(() => {
    return () => setPlayingId(null);
  }, []);

  return (
    <div className="flex flex-col h-full bg-background relative overflow-hidden">
      <TopNav title="" />

      <main className="flex-1 overflow-y-auto px-4 py-8 pb-24 relative z-10 scrollbar-hide">
        <div className="flex flex-col items-center justify-center mb-10 text-center relative z-20">
          <motion.div
            animate={
              playingId
                ? { rotate: [-5, 5, -5], y: [0, -10, 0] }
                : { y: [0, -4, 0] }
            }
            transition={{
              repeat: Infinity,
              duration: playingId ? 0.8 : 3,
              ease: "easeInOut",
            }}
            className="relative"
          >
            <VanyaMascot
              size="lg"
              variant="cub"
              className="mb-6 border-gold/50 shadow-[0_0_30px_rgba(201,168,76,0.2)]"
              animateIdle={false}
            />

            {/* Music notes when playing */}
            <AnimatePresence>
              {playingId && (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 0, x: -20 }}
                    animate={{ opacity: 1, y: -40, x: -40 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-0 left-0 text-gold text-2xl"
                  >
                    ♪
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 0, x: 20 }}
                    animate={{ opacity: 1, y: -60, x: 40 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute top-0 right-0 text-gold text-3xl"
                  >
                    ♫
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </motion.div>

          <h1 className="text-4xl text-gold font-serif mb-3 tracking-tilt drop-shadow-md">
            Forest Sounds
          </h1>
          <p className="text-sm text-on-surface-variant max-w-[280px] leading-relaxed">
            Immerse yourself in the auditory landscape of Karnataka. Listen to
            the untamed wilderness.
          </p>
        </div>

        <div className="flex flex-col gap-4 relative z-10">
          {SOUNDS.map((sound, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, type: "spring", bounce: 0.4 }}
              key={sound.id}
              className={`bg-surface-container rounded-[24px] p-5 flex items-center justify-between border transition-all duration-300 shadow-md ${
                playingId === sound.id
                  ? "border-gold shadow-[0_0_15px_rgba(201,168,76,0.2)]"
                  : "border-outline/20 hover:border-gold/30"
              }`}
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => togglePlay(sound.id, sound.fact)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all bg-background border shadow-inner ${
                    playingId === sound.id
                      ? "text-gold border-gold"
                      : "text-primary-brand border-black/10"
                  }`}
                >
                  {playingId === sound.id ? (
                    <Pause size={24} fill="currentColor" />
                  ) : (
                    <Play size={24} fill="currentColor" className="ml-1" />
                  )}
                </button>
                <div className="pt-1">
                  <h4 className="font-bold text-on-surface text-lg tracking-tight leading-tight">
                    {sound.name}
                  </h4>
                  <p className="text-[11px] text-on-surface-variant italic mt-0.5">
                    {sound.scientific}
                  </p>
                </div>
              </div>

              {/* Animated Waveform */}
              <div className="flex items-end gap-1 h-8 shrink-0">
                {[1, 2.5, 1.5, 3, 2].map((h, idx) => (
                  <motion.div
                    key={idx}
                    animate={
                      playingId === sound.id
                        ? { height: [h * 4, h * 12, h * 4] }
                        : { height: h * 4 }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      delay: idx * 0.1,
                      ease: "easeOut",
                    }}
                    className={`w-1.5 rounded-full ${playingId === sound.id ? "bg-gold" : "bg-outline/30"}`}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
