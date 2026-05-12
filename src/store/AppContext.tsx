import { createContext, useContext, useState, ReactNode } from 'react';
import { TranslationKey, t as translateFn } from '../lib/i18n';

type Screen = 'splash' | 'onboarding' | 'home' | 'detail' | 'alerts' | 'report' | 'sounds' | 'safety' | 'achievements';
export type Language = 'en' | 'kn';

interface AppContextType {
  screen: Screen;
  direction: number;
  navigate: (to: Screen, dir?: number) => void;
  selectedSpeciesId: string | null;
  setSelectedSpeciesId: (id: string | null) => void;
  unlockedBadges: string[];
  unlockBadge: (id: string) => void;
  vanyaMessage: string | null;
  speakVanya: (msg: string, duration?: number) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>('splash');
  const [direction, setDirection] = useState(0);
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string | null>(null);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [vanyaMessage, setVanyaMessage] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');

  const navigate = (to: Screen, dir: number = 0) => {
    setDirection(dir);
    setScreen(to);
  };

  const unlockBadge = (id: string) => {
    if (!unlockedBadges.includes(id)) {
      setUnlockedBadges(prev => [...prev, id]);
      speakVanya(`You earned the ${id} badge! 🏆`);
    }
  };

  const speakVanya = (msg: string, duration: number = 3000) => {
    setVanyaMessage(msg);
    setTimeout(() => {
      setVanyaMessage(null);
    }, duration);
  };

  const t = (key: TranslationKey) => translateFn(key, language);

  return (
    <AppContext.Provider value={{
      screen,
      direction,
      navigate,
      selectedSpeciesId,
      setSelectedSpeciesId,
      unlockedBadges,
      unlockBadge,
      vanyaMessage,
      speakVanya,
      language,
      setLanguage,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
