import { useApp } from "../store/AppContext";
import {
  Bell,
  BookOpen,
  AlertTriangle,
  Camera,
  ShieldCheck,
  Volume2,
  ArrowLeft,
} from "lucide-react";
import { VanyaMascot } from "./VanyaMascot";

export function TopNav({
  title,
  backTo,
  showVanya = true,
}: {
  title: string;
  backTo?: "home" | "alerts";
  showVanya?: boolean;
}) {
  const { navigate, language, setLanguage, t } = useApp();
  
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'kn' : 'en');
  };

  return (
    <header className="bg-primary-container h-16 flex items-center justify-between px-4 sticky top-0 z-50 shadow-md">
      <div className="flex items-center gap-3">
        {backTo ? (
          <button
            onClick={() => navigate(backTo, -1)}
            className="p-2 -ml-2 text-gold hover:opacity-80 active:scale-95 transition-all"
          >
            <ArrowLeft size={24} />
          </button>
        ) : showVanya ? (
          <VanyaMascot size="sm" animateIdle={false} />
        ) : null}
        <h1 className="text-xl font-extrabold text-gold tracking-tight">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <button 
          onClick={toggleLanguage}
          className="text-xs font-bold text-gold border border-gold/40 px-2 py-1 rounded hover:bg-gold/10 transition-colors"
        >
          {t('langToggle')}
        </button>
        <button className="text-gold p-2 hover:opacity-80 active:scale-95 transition-all w-10">
          <Bell size={24} />
        </button>
      </div>
    </header>
  );
}

export function BottomNav() {
  const { screen, navigate, t } = useApp();

  const items = [
    { id: "home", icon: BookOpen, label: t("wiki") },
    { id: "alerts", icon: AlertTriangle, label: t("alerts") },
    { id: "report", icon: Camera, label: t("report") },
    { id: "safety", icon: ShieldCheck, label: t("safety") },
    { id: "sounds", icon: Volume2, label: t("sounds") },
  ] as const;

  // Don't show bottom nav on splash, onboarding, report
  if (["splash", "onboarding", "report", "detail"].includes(screen))
    return null;

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-primary-container h-20 md:h-16 flex items-center justify-around px-2 border-t border-gold/10 z-50 rounded-t-2xl pb-4 md:pb-0 shadow-[0_-4px_6px_-1px_rgba(26,36,22,0.15)]">
      {items.map((item) => {
        const isActive = screen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => navigate(item.id as any, 0)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ${
              isActive
                ? "bg-tertiary-container text-on-tertiary-container px-4 py-1.5 rounded-full scale-100 shadow-inner"
                : "text-gold opacity-70 w-16 hover:bg-white/5 rounded-xl py-1 scale-95"
            }`}
          >
            <item.icon
              size={isActive ? 22 : 24}
              strokeWidth={isActive ? 2.5 : 2}
              className={isActive ? "mb-0.5" : "mb-1"}
            />
            <span className="text-[10px] font-bold tracking-wide">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
