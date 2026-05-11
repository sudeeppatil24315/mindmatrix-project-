import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../store/AppContext";
import { VanyaMascot } from "../components/VanyaMascot";
import {
  ArrowRight,
  BookOpen,
  ShieldCheck,
  Volume2,
  BellRing,
} from "lucide-react";

const SLIDES = [
  {
    title: "Meet Vanya!",
    desc: "Your guide to Karnataka's incredible wildlife kingdom 🌿",
    vanyaMsg:
      "Hi! I'm Vanya, Karnataka's Black Panther! Let's explore together!",
    icon: null,
  },
  {
    title: "Discover the Wild",
    desc: "Learn about 120+ species, hear real forest sounds, and get safety tips.",
    vanyaMsg: "I've collected so many secrets to show you! 🐾",
    cards: [
      {
        icon: BookOpen,
        title: "Wildlife Wiki",
        desc: "Detailed guides on native species.",
      },
      {
        icon: ShieldCheck,
        title: "Safety Guides",
        desc: "Essential survival protocols.",
      },
      {
        icon: Volume2,
        title: "Forest Sounds",
        desc: "Acoustic identification training.",
      },
    ],
  },
  {
    title: "Stay Safe Together",
    desc: "Get instant community alerts when wildlife is near your village.",
    vanyaMsg: "We protect each other in the forest! 🚨",
    icon: BellRing,
  },
];

export function OnboardingScreen() {
  const { navigate } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < SLIDES.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      navigate("home", 1);
    }
  };

  const slide = SLIDES[currentSlide];

  return (
    <div
      className="h-full w-full flex flex-col p-6 relative bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage:
          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCqIoVVas8zDbmxHZl5WXLDpO6p3UCdUT0RxHzXuFHo9ZXAQqeBL1ELcYbW9b21f3LagdWNtXchrRuYx2JXNtC9u5aLC9xUV5nuNn_GuvkX13d07xnEWv6sR_d2VgAyJG28yXt9RyMx3J1iG3CXzCkB99fstz-6mxujB5n0cMKHZqQtK_J8c_3uh0mdDOF064X6A2HCUUNCny5wpyxjq-GgYpgDPHPNCW1pGhvTDzCyaLIbgcojVGF_fS_vNykRx0UKmq6aFsL2b6UL")',
      }}
    >
      <div className="absolute inset-0 bg-dark-forest/90 backdrop-blur-sm" />

      <header className="absolute top-0 right-0 z-50 p-4 sm:p-6">
        {currentSlide < SLIDES.length - 1 && (
          <button
            onClick={() => navigate("home", 1)}
            className="text-gold font-bold py-2 px-4 hover:bg-white/10 rounded-full transition-colors drop-shadow-md"
          >
            Skip
          </button>
        )}
      </header>

      <main className="relative z-10 flex-1 overflow-y-auto w-full pb-24 scrollbar-hide">
        <div className="min-h-full flex flex-col items-center justify-center max-w-md mx-auto py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center w-full mt-8"
            >
              <div className="mb-6 relative">
                <VanyaMascot
                  className="w-32 h-32 sm:w-48 sm:h-48 border-4"
                  variant="cub"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="absolute -top-4 -right-10 sm:-right-16 bg-cream text-dark-forest p-3 rounded-2xl rounded-bl-none shadow-xl border border-gold/30 text-[11px] sm:text-sm font-bold max-w-[140px] sm:max-w-[180px] z-20 leading-tight"
                >
                  {slide.vanyaMsg}
                </motion.div>
              </div>

              <h1 className="text-3xl sm:text-4xl text-gold font-serif text-center mb-3 leading-tight drop-shadow-md">
                {slide.title}
              </h1>
              <p className="text-center text-sm sm:text-base text-cream/90 mb-8 px-4 drop-shadow-sm">
                {slide.desc}
              </p>

              {slide.cards && (
                <div className="space-y-3 w-full">
                  {slide.cards.map((card, idx) => (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 + 0.3 }}
                      key={idx}
                      className="bg-surface-container p-4 rounded-xl flex items-center gap-4 shadow-lg border-b-2 border-gold/30"
                    >
                      <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-gold border border-gold/10">
                        <card.icon size={24} />
                      </div>
                      <div className="text-cream">
                        <h3 className="font-bold">{card.title}</h3>
                        <p className="text-xs opacity-70">{card.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {slide.icon && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.3 }}
                  className="w-32 h-32 bg-alert-red/20 rounded-full flex items-center justify-center border-4 border-alert-red mt-4"
                >
                  <slide.icon size={64} className="text-alert-red" />
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <footer className="absolute bottom-0 left-0 w-full z-20 flex justify-between items-center py-6 px-6 sm:px-8 bg-gradient-to-t from-dark-forest/90 to-transparent">
        <div className="flex gap-2">
          {SLIDES.map((_, idx) => (
            <motion.div
              key={idx}
              animate={{
                width: currentSlide === idx ? 32 : 8,
                backgroundColor:
                  currentSlide === idx ? "#C9A84C" : "rgba(201, 168, 76, 0.3)",
              }}
              className="h-2 rounded-full"
            />
          ))}
        </div>
        <button
          onClick={nextSlide}
          className="bg-gold text-dark-forest px-8 py-3 rounded-full font-bold flex items-center gap-2 shadow-[0_4px_14px_rgba(201,168,76,0.3)] hover:scale-105 active:scale-95 transition-all"
        >
          {currentSlide === SLIDES.length - 1 ? "Let's Begin!" : "Next"}{" "}
          <ArrowRight size={20} />
        </button>
      </footer>
    </div>
  );
}
