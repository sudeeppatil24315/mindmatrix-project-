/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion } from "motion/react";
import { AppProvider, useApp } from "./store/AppContext";
import { SplashScreen } from "./screens/SplashScreen";
import { OnboardingScreen } from "./screens/OnboardingScreen";
import { WikiScreen } from "./screens/WikiScreen";
import { DetailScreen } from "./screens/DetailScreen";
import { AlertsScreen } from "./screens/AlertsScreen";
import { ReportScreen } from "./screens/ReportScreen";
import { SafetyScreen } from "./screens/SafetyScreen";
import { SoundsScreen } from "./screens/SoundsScreen";
import { GlobalVanya } from "./components/VanyaMascot";

function AppContent() {
  const { screen, direction } = useApp();

  const renderScreen = () => {
    switch (screen) {
      case "splash":
        return <SplashScreen />;
      case "onboarding":
        return <OnboardingScreen />;
      case "home":
        return <WikiScreen />;
      case "detail":
        return <DetailScreen />;
      case "alerts":
        return <AlertsScreen />;
      case "report":
        return <ReportScreen />;
      case "safety":
        return <SafetyScreen />;
      case "sounds":
        return <SoundsScreen />;
      default:
        return <WikiScreen />;
    }
  };

  const variants = {
    initial: (dir: number) => ({
      x: dir > 0 ? "100%" : dir < 0 ? "-100%" : 0,
      opacity: dir === 0 && screen !== "splash" ? 0 : 1,
      scale: dir === 0 && screen !== "splash" ? 0.95 : 1,
    }),
    animate: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? "-50%" : dir < 0 ? "100%" : 0,
      opacity: dir === 0 ? 0 : 1,
      scale: dir === 0 ? 1.05 : 1,
      transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] },
    }),
  };

  return (
    <div className="fixed inset-0 bg-black overflow-hidden flex justify-center">
      {/* Mobile constraint frame for desktop viewing */}
      <div className="w-full h-full sm:w-[400px] sm:max-h-[850px] sm:h-[95vh] sm:rounded-3xl sm:my-auto sm:border-8 sm:border-surface-container shadow-2xl relative overflow-hidden bg-background">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={screen}
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
        <GlobalVanya />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
