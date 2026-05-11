import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../store/AppContext";
import { SAFETY_GUIDES } from "../lib/data";
import { TopNav, BottomNav } from "../components/Navigation";
import {
  Eye,
  Plus,
  Navigation,
  ChevronDown,
  Check,
  PhoneCall,
} from "lucide-react";
import { VanyaMascot } from "../components/VanyaMascot";

export function SafetyScreen() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { navigate } = useApp();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Eye":
        return <Eye size={20} />;
      case "Plus":
        return <Plus size={20} />;
      case "Navigation":
        return <Navigation size={20} />;
      default:
        return <Check size={20} />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-background relative overflow-hidden">
      <TopNav title="" />

      <main className="flex-1 overflow-y-auto px-4 py-6 pb-24 relative z-10 scrollbar-hide">
        <section className="relative bg-surface-container rounded-[24px] p-6 mb-8 border border-outline-variant/30 overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gold/10 rounded-full blur-3xl -translate-y-1/4 pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 bg-primary-brand/10 px-3 py-1.5 rounded-full border border-primary-brand/20 w-fit shadow-sm">
              <span className="text-[10px] font-bold tracking-widest uppercase text-primary-brand">
                Field Manual
              </span>
            </div>

            <h2 className="text-4xl text-gold font-serif leading-tight drop-shadow-sm">
              Co-existence Guide
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Karnataka's deep forests are home to magnificent wildlife. Learn
              how to share their habitat safely with expert advice from our
              ranger team.
            </p>
          </div>
          <div className="absolute -bottom-6 -right-6 opacity-30 select-none">
            <VanyaMascot
              size="lg"
              variant="face"
              className="border-none shadow-none bg-transparent grayscale-[50%]"
              animateIdle={false}
            />
          </div>
        </section>

        <section className="space-y-4">
          {SAFETY_GUIDES.map((guide, i) => (
            <motion.div
              key={guide.id}
              layout
              className={`rounded-[24px] overflow-hidden transition-all duration-300 border ${
                openIdx === i
                  ? "bg-surface-container-high border-gold/30 shadow-xl"
                  : "bg-surface-container border-outline/20 hover:border-gold/20"
              }`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full p-5 flex items-center justify-between text-left focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full bg-background flex items-center justify-center border border-black/10 shadow-inner shrink-0 ${
                      i === 0
                        ? "text-gold"
                        : i === 1
                          ? "text-alert-red"
                          : "text-primary-brand"
                    }`}
                  >
                    {getIcon(guide.icon)}
                  </div>
                  <span className="font-bold text-on-surface text-lg tracking-tight pt-1">
                    {guide.title}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: openIdx === i ? 180 : 0 }}
                  className="text-gold shrink-0"
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-5 pb-5 pt-2"
                  >
                    <p className="text-sm text-on-surface-variant leading-relaxed p-4 bg-background/50 rounded-2xl border border-white/5 whitespace-pre-wrap">
                      {guide.content.split(". ").map((sentence, idx) => (
                        <span key={idx} className="block mb-2 last:mb-0">
                          {sentence.match(/^\d\./) ? (
                            <span className="font-bold text-gold inline-block w-5">
                              {sentence.substring(0, 2)}
                            </span>
                          ) : (
                            ""
                          )}
                          {sentence.replace(/^\d\.\s/, "")}
                          {sentence.endsWith(".") ? "" : "."}
                        </span>
                      ))}
                    </p>
                    <button className="w-full mt-4 py-3.5 bg-primary-brand/10 text-primary-brand rounded-full text-xs font-extrabold flex items-center justify-center gap-2 border border-primary-brand/30 hover:bg-primary-brand/20 transition-colors uppercase tracking-widest">
                      <PhoneCall size={14} /> Call Helpline
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
