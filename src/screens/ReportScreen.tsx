import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../store/AppContext";
import { SPECIES } from "../lib/data";
import { VanyaMascot } from "../components/VanyaMascot";
import { ChevronRight, X, Navigation, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

export function ReportScreen() {
  const { navigate, unlockBadge } = useApp();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    unlockBadge("hero");
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#c9a84c", "#abcfb8", "#93000a", "#1a3a2a"],
    });
  };

  if (submitted) {
    return (
      <div className="h-full w-full bg-background flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-forest/40 pointer-events-none" />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.6 }}
          className="mb-8 z-10 relative"
        >
          <div className="absolute inset-0 bg-primary-brand rounded-full blur-3xl opacity-20" />
          <CheckCircle2
            size={100}
            className="text-primary-brand drop-shadow-lg"
          />
        </motion.div>

        <h2 className="text-4xl text-gold font-serif mb-4 z-10 drop-shadow-md">
          Sighting Reported!
        </h2>
        <p className="text-on-surface-variant mb-12 z-10 max-w-sm text-lg">
          Thank you for keeping the community safe. Your report has been
          verified and broadcasted.
        </p>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("home", -1)}
          className="bg-gold text-dark-forest px-10 py-4 rounded-full font-extrabold z-10 shadow-xl tracking-wide uppercase text-sm"
        >
          Back Home
        </motion.button>
        <VanyaMascot
          size="lg"
          variant="cub"
          className="absolute -bottom-10 opacity-30 blur-[2px]"
        />
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-background flex flex-col relative overflow-hidden">
      {/* Background Dim */}
      <div className="absolute inset-0 bg-dark-forest/80 backdrop-blur-sm pointer-events-none z-0" />

      {/* Bottom Sheet style container */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="mt-auto h-[90%] bg-[#F5F0E8] rounded-t-[40px] flex flex-col relative z-10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] overflow-hidden border-t-4 border-gold"
      >
        <div className="flex justify-center p-5 cursor-grab">
          <div className="w-16 h-1.5 bg-dark-forest/20 rounded-full" />
        </div>

        <header className="px-8 py-2 flex justify-between items-center bg-[#F5F0E8] z-20">
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#1A3A2A] tracking-tight">
              Report Sighting
            </h2>
            <p className="text-sm text-[#1A3A2A]/60 font-bold uppercase tracking-widest mt-1">
              Step {step} of 3
            </p>
          </div>
          <button
            onClick={() => navigate("home", -1)}
            className="p-3 bg-dark-forest/5 rounded-full text-dark-forest hover:bg-dark-forest/10 transition-colors"
          >
            <X size={20} />
          </button>
        </header>

        <main className="flex-1 p-8 overflow-y-auto mb-20 scrollbar-hide text-[#1A3A2A]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="font-bold flex items-center gap-2 text-lg">
                    <span className="w-6 h-6 rounded-full bg-gold text-[#1A3A2A] flex items-center justify-center text-xs">
                      1
                    </span>
                    Select Animal
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {SPECIES.map((s) => (
                      <button
                        key={s.id}
                        className="aspect-square bg-dark-forest/5 rounded-2xl relative overflow-hidden group border-2 border-transparent focus:border-gold active:scale-95 transition-all shadow-sm"
                      >
                        <img
                          src={s.image}
                          alt={s.name}
                          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity mix-blend-multiply"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-forest/90 via-transparent to-transparent" />
                        <span className="absolute top-3 right-3 text-2xl drop-shadow-md">
                          {s.emoji}
                        </span>
                        <span className="absolute bottom-3 left-3 text-white text-sm font-bold tracking-wide">
                          {s.name.split(" ")[1] || s.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="font-bold flex items-center gap-2 text-lg">
                    <span className="w-6 h-6 rounded-full bg-gold text-[#1A3A2A] flex items-center justify-center text-xs">
                      2
                    </span>
                    Location
                  </h3>
                  <div className="bg-white p-4 rounded-2xl flex items-center gap-3 border border-dark-forest/10 shadow-sm focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/20 transition-all">
                    <Navigation size={20} className="text-gold shrink-0" />
                    <input
                      type="text"
                      defaultValue="Bandipur Tiger Reserve"
                      placeholder="Search Area"
                      className="bg-transparent border-none outline-none text-[#1A3A2A] w-full text-sm font-bold"
                    />
                  </div>
                  <div className="h-48 bg-dark-forest/5 rounded-2xl flex items-center justify-center text-dark-forest/30 border border-dark-forest/10 overflow-hidden relative shadow-inner">
                    <img
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"
                      alt="map"
                      className="w-full h-full object-cover opacity-50 grayscale"
                    />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-alert-red rounded-full border-2 border-white shadow-[0_0_15px_rgba(217,79,58,0.8)] animate-pulse" />
                  </div>
                </div>
              )}
              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="font-bold flex items-center gap-2 text-lg">
                    <span className="w-6 h-6 rounded-full bg-gold text-[#1A3A2A] flex items-center justify-center text-xs">
                      3
                    </span>
                    Additional Notes
                  </h3>
                  <textarea
                    className="w-full bg-white p-5 rounded-2xl border border-dark-forest/10 text-[#1A3A2A] outline-none h-48 shadow-sm focus:border-gold focus:ring-2 focus:ring-gold/20 resize-none font-medium"
                    placeholder="Enter details like direction of movement, behavior, number of animals..."
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="absolute bottom-0 w-full p-6 bg-gradient-to-t from-[#F5F0E8] via-[#F5F0E8] to-transparent flex gap-4 items-end z-20 pb-safe">
          <div className="-mb-4 hidden sm:block shrink-0">
            <VanyaMascot
              size="sm"
              variant="cub"
              className="border-none shadow-none bg-transparent"
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => (step < 3 ? setStep(step + 1) : handleSubmit())}
            className={`flex-1 py-4 rounded-full font-extrabold flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(0,0,0,0.2)] tracking-wider uppercase text-sm ${
              step === 3 ? "bg-alert-red text-white" : "bg-[#1A3A2A] text-gold"
            }`}
          >
            {step === 3 ? "Submit Alert" : "Next Step"}{" "}
            <ChevronRight size={20} strokeWidth={3} />
          </motion.button>
        </footer>
      </motion.div>
    </div>
  );
}
