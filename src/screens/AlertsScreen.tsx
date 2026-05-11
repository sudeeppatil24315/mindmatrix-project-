import { motion } from "motion/react";
import { useApp } from "../store/AppContext";
import { ALERTS } from "../lib/data";
import { TopNav, BottomNav } from "../components/Navigation";
import { Plus, Eye, Navigation, BellRing, MapIcon } from "lucide-react";
import { VanyaMascot } from "../components/VanyaMascot";

export function AlertsScreen() {
  const { navigate } = useApp();

  return (
    <div className="flex flex-col h-full bg-background relative overflow-hidden">
      <TopNav title="Movement Alerts" />

      <main className="flex-1 overflow-y-auto px-4 py-6 pb-24 relative z-10 scrollbar-hide">
        <div className="flex justify-between items-center mb-1">
          <p className="text-xs text-on-surface-variant max-w-[200px] leading-relaxed">
            Real-time wildlife tracking within a 5km radius.
          </p>
          <button className="flex items-center gap-1.5 text-primary-brand font-bold text-xs bg-primary-brand/10 px-3 py-2 rounded-full hover:bg-primary-brand/20 transition-colors">
            <MapIcon size={14} /> MAP VIEW
          </button>
        </div>

        <div className="space-y-4 mt-6">
          {ALERTS.map((alert, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, type: "spring", bounce: 0.4 }}
              key={alert.id}
              className={`p-5 rounded-[24px] flex items-center gap-4 relative overflow-hidden transition-all cursor-pointer ${
                alert.status === "Active"
                  ? "bg-surface-container-high border-l-4 border-alert-red shadow-lg hover:bg-surface-container-highest"
                  : "bg-surface-container opacity-50 border-l-4 border-outline grayscale-[50%]"
              }`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-alert-red/5 rounded-bl-full pointer-events-none" />

              <div className="w-14 h-14 bg-surface rounded-full flex items-center justify-center text-3xl shadow-sm shrink-0 border border-black/5 z-10">
                <span className="drop-shadow-sm">{alert.icon}</span>
              </div>

              <div className="flex-1 z-10">
                <h3 className="font-bold text-on-surface tracking-tight">
                  {alert.title}
                </h3>
                <div className="flex items-center gap-1.5 text-[11px] text-on-surface-variant mt-1 font-medium">
                  <Navigation
                    size={12}
                    className="text-primary-brand shrink-0"
                  />{" "}
                  <span className="truncate max-w-[150px]">
                    {alert.location}
                  </span>
                </div>
                <div
                  className={`text-[10px] font-bold mt-1.5 uppercase tracking-wide ${alert.status === "Active" ? "text-alert-red" : "text-on-surface-variant"}`}
                >
                  {alert.status === "Active"
                    ? `Expires in ${alert.expires}`
                    : alert.expires}
                </div>
              </div>

              <div className="w-10 h-10 flex items-center justify-center shrink-0 z-10 bg-black/20 rounded-full">
                {alert.status === "Active" ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 4,
                      ease: "linear",
                    }}
                  >
                    <Plus
                      size={20}
                      className="text-alert-red drop-shadow-[0_0_8px_rgba(217,79,58,0.8)]"
                    />
                  </motion.div>
                ) : (
                  <Eye size={20} className="text-on-surface-variant" />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-col items-center gap-6"
        >
          <div className="flex items-end gap-3 px-2 w-full justify-end relative">
            <div className="bg-[#F5F0E8] text-[#1A3A2A] text-xs font-bold p-3 px-4 rounded-2xl rounded-br-none border border-gold/30 shadow-[0_8px_20px_rgba(0,0,0,0.3)] max-w-[180px]">
              Stay alert! Wildlife nearby <span className="text-lg">🚨</span>
            </div>
            <VanyaMascot size="sm" variant="cub" />
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            onClick={() => navigate("report", 0)}
            className="w-full bg-error-container text-on-error-container font-extrabold py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(147,0,10,0.4)] border border-alert-red/30 tracking-wide"
          >
            <BellRing size={20} className="animate-pulse" /> REPORT SIGHTING
          </motion.button>
        </motion.div>
      </main>
      <BottomNav />
    </div>
  );
}
