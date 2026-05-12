import { motion } from "motion/react";
import { useApp } from "../store/AppContext";
import { SPECIES } from "../lib/data";
import { TopNav } from "../components/Navigation";
import {
  Heart,
  Share2,
  Info,
  Weight,
  Ruler,
  Utensils,
  Trees,
  Eye,
} from "lucide-react";
import { VanyaMascot } from "../components/VanyaMascot";

export function DetailScreen() {
  const { selectedSpeciesId, navigate, t, language } = useApp();
  const species = SPECIES.find((s) => s.id === selectedSpeciesId);

  if (!species) return null;

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden relative">
      <TopNav title="" backTo="home" showVanya={false} />

      {/* Absolute Parallax Hero Image */}
      <div className="absolute top-0 left-0 w-full h-[55vh] z-0 overflow-hidden bg-surface-variant">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${species.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      {/* Floating Actions */}
      <div className="absolute top-20 right-4 flex flex-col gap-3 z-20">
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="p-3 bg-surface/40 backdrop-blur-md rounded-full text-on-surface hover:bg-surface/60 transition-colors shadow-lg border border-white/10"
        >
          <Heart size={20} />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="p-3 bg-surface/40 backdrop-blur-md rounded-full text-on-surface hover:bg-surface/60 transition-colors shadow-lg border border-white/10"
        >
          <Share2 size={20} />
        </motion.button>
      </div>

      <main className="flex-1 overflow-y-auto z-10 pt-[35vh] pb-12 scrollbar-hide relative">
        <div className="px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="bg-alert-red text-white px-3 py-1 rounded shadow-md text-[10px] font-bold uppercase tracking-widest mb-3 inline-block">
              {species.status === 'Endangered' ? t('statusEndangered') : species.status === 'Vulnerable' ? t('statusVulnerable') : t('statusLeastConcern')}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-on-surface drop-shadow-md leading-tight">
              {language === 'kn' ? species.kannadaName : species.name}
            </h1>
            <p className="italic text-gold text-lg mt-1 font-serif">
              {species.scientificName}
            </p>
          </motion.div>
        </div>

        <div className="mt-8 bg-background relative px-6 space-y-8 pb-12">
          {/* Key Characteristics Bento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-surface-container-low rounded-[24px] p-6 space-y-5 border border-outline-variant/30 shadow-lg relative overflow-hidden"
          >
            <div className="absolute -right-12 -top-12 w-32 h-32 bg-gold/5 rounded-full blur-2xl pointer-events-none" />
            <h3 className="text-gold font-serif text-xl flex items-center gap-2">
              <Info size={20} className="opacity-80" /> {t('characteristics')}
            </h3>
            <ul className="space-y-4 relative z-10">
              {[
                { icon: Weight, label: t('weight'), value: species.weight },
                { icon: Ruler, label: t('length'), value: species.length },
                { icon: Utensils, label: t('diet'), value: species.diet },
                { icon: Trees, label: t('habitat'), value: species.habitat },
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center shrink-0 border border-gold/10">
                    <item.icon size={16} className="text-gold" />
                  </div>
                  <div className="text-sm pt-1">
                    <span className="font-bold text-on-surface">
                      {item.label}:
                    </span>{" "}
                    <span className="text-on-surface-variant leading-relaxed block mt-0.5">
                      {item.value}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Vanya Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-[#F5F0E8] p-6 rounded-[24px] border-l-[6px] border-gold shadow-[0_8px_30px_rgba(0,0,0,0.4)] relative overflow-hidden text-[#1A3A2A]"
          >
            {/* Texture overlay */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')] mix-blend-multiply pointer-events-none" />

            <div className="flex gap-4 items-start relative z-10">
              <div className="shrink-0">
                <VanyaMascot size="sm" animateIdle={true} />
              </div>
              <div>
                <h4 className="font-serif text-xl leading-tight mb-2 font-bold tracking-tight">
                  {t('vanyaSays')}
                </h4>
                <p className="text-sm opacity-85 leading-relaxed italic font-medium">
                  {species.fact}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Conservation Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="border-t-4 border-alert-red rounded-[24px] p-6 bg-surface-container-highest shadow-lg"
          >
            <h4 className="text-on-surface font-serif text-xl mb-3 tracking-tight">
              {t('conservation')}
            </h4>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
              {t('conservationDesc')}
            </p>
            <button
              onClick={() => navigate("report", 0)}
              className="w-full py-3.5 rounded-full border border-gold text-gold font-bold flex items-center justify-center gap-2 hover:bg-gold/10 active:scale-[0.98] transition-all tracking-wide text-sm"
            >
              <Eye size={18} /> {t('reportSighting')}
            </button>
          </motion.div>

          {/* Related Species List (Horizontal scroll) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h4 className="text-on-surface font-serif text-2xl mb-4 tracking-tight">
              {t('related')}
            </h4>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2 snap-x">
              {SPECIES.filter((s) => s.id !== species.id).map((s) => (
                <button
                  key={s.id}
                  onClick={() => navigate("home")}
                  className="min-w-[200px] bg-surface-container rounded-2xl overflow-hidden border border-gold/5 shadow-md snap-start group text-left hover:border-gold/30 transition-colors"
                >
                  <div className="h-32 bg-surface-variant overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h5 className="font-bold text-on-surface text-sm mb-1 group-hover:text-gold transition-colors">
                      {language === 'kn' ? s.kannadaName : s.name}
                    </h5>
                    <p className="text-[10px] text-on-surface-variant italic truncate">
                      {s.scientificName}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
