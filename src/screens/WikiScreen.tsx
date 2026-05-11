import { motion } from "motion/react";
import { useApp } from "../store/AppContext";
import { SPECIES } from "../lib/data";
import { TopNav, BottomNav } from "../components/Navigation";
import { Search, Filter } from "lucide-react";
import { useEffect } from "react";

export function WikiScreen() {
  const { navigate, setSelectedSpeciesId, unlockBadge } = useApp();

  // Unlock badge on first entry
  useEffect(() => {
    unlockBadge("scout");
  }, [unlockBadge]);

  return (
    <div className="flex flex-col h-full bg-background relative overflow-hidden">
      {/* Abstract background layers */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-container/30 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px] pointer-events-none translate-y-1/4 -translate-x-1/4" />

      <TopNav title="" />

      <main className="flex-1 overflow-y-auto pb-24 relative z-10 scrollbar-hide">
        {/* Parallax Hero Section */}
        <section className="p-4 pt-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary-container to-[#0A1A12] rounded-3xl p-6 relative overflow-hidden shadow-2xl border border-gold/10"
          >
            <div className="relative z-10">
              <span className="text-3xl mb-2 block drop-shadow-lg">🌳</span>
              <h2 className="text-3xl font-serif text-gold mb-6 leading-tight drop-shadow-md">
                Pride of Karnataka's Wild
              </h2>
              <div className="flex flex-wrap gap-2">
                {["127 Species", "14 Reserves", "3.2k Community"].map(
                  (tag, i) => (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 + 0.3 }}
                      key={tag}
                      className="bg-surface/40 backdrop-blur-md text-gold text-xs px-4 py-2 rounded-full border border-gold/20 shadow-sm font-bold tracking-wide"
                    >
                      {tag}
                    </motion.span>
                  ),
                )}
              </div>
            </div>
            {/* Parallax decoration */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
              className="absolute -right-16 -top-16 w-64 h-64 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.15)_0,transparent_70%)] rounded-full blur-xl"
            />
          </motion.div>
        </section>

        {/* Search */}
        <section className="px-4 mb-6 sticky top-0 z-20 pt-2 pb-2 bg-background/80 backdrop-blur-md">
          <div className="bg-surface-container-high rounded-full flex items-center px-5 py-3.5 shadow-inner border border-outline/20 focus-within:border-gold/50 transition-colors">
            <Search className="text-gold mr-3 opacity-70" size={20} />
            <input
              type="text"
              placeholder="Search species..."
              className="bg-transparent border-none outline-none text-on-surface w-full text-sm font-bold placeholder:text-on-surface-variant/50 placeholder:font-normal"
            />
          </div>
        </section>

        {/* Wiki Grid */}
        <section className="px-4">
          <div className="flex justify-between items-end mb-6 pl-2">
            <h3 className="text-2xl font-serif text-on-surface tracking-tight">
              Wildlife Wiki
            </h3>
            <button className="flex items-center gap-1.5 text-gold text-[10px] font-bold uppercase tracking-widest bg-gold/10 px-3 py-1.5 rounded-full">
              Filter <Filter size={12} strokeWidth={3} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {SPECIES.map((species, i) => (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, type: "spring", bounce: 0.4 }}
                key={species.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSelectedSpeciesId(species.id);
                  navigate("detail", 1);
                }}
                className="bg-cream rounded-[24px] p-5 flex flex-col gap-4 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)] border border-[#E8E0D0] relative overflow-hidden group cursor-pointer"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/5 rounded-bl-full group-hover:scale-125 transition-transform duration-500 origin-top-right pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-dark-forest/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="flex justify-between items-start relative z-10">
                  <div className="flex gap-5">
                    <div className="w-14 h-14 bg-white/50 rounded-2xl flex items-center justify-center shadow-sm border border-black/5 shrink-0">
                      <span className="text-3xl drop-shadow-sm">
                        {species.emoji}
                      </span>
                    </div>
                    <div className="text-dark-forest pt-1">
                      <h4 className="text-xl font-bold leading-tight tracking-tight">
                        {species.name}
                      </h4>
                      <p className="text-sm italic opacity-70 mt-0.5">
                        {species.scientificName}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center relative z-10 mt-2">
                  <span
                    className={`text-[10px] uppercase font-bold px-3 py-1.5 rounded-full border tracking-wider shadow-sm ${
                      species.status === "Endangered"
                        ? "bg-[#D94F3A]/10 text-[#D94F3A] border-[#D94F3A]/20"
                        : species.status === "Vulnerable"
                          ? "bg-[#C9A84C]/15 text-[#8A6A20] border-[#C9A84C]/30"
                          : "bg-[#456553]/15 text-[#2A4A3A] border-[#456553]/30"
                    }`}
                  >
                    {species.status}
                  </span>
                  <span className="text-dark-forest/50 text-xs font-bold">
                    {species.location}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
