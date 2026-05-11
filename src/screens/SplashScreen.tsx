import { useEffect } from "react";
import { motion } from "motion/react";
import { useApp } from "../store/AppContext";
import { VanyaMascot } from "../components/VanyaMascot";

export function SplashScreen() {
  const { navigate } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("onboarding", 1);
    }, 4500); // Wait for the sequence to complete
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-full w-full bg-background flex flex-col items-center justify-center relative overflow-hidden">
      {/* Particle background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-1.5 h-1.5 bg-gold rounded-full absolute top-[20%] left-[30%] shadow-[0_0_8px_rgba(201,168,76,0.8)]"
        />
        <motion.div
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="w-1 h-1 bg-gold rounded-full absolute top-[60%] right-[20%] shadow-[0_0_8px_rgba(201,168,76,0.8)]"
        />
        <motion.div
          animate={{ y: [0, -25, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="w-2 h-2 bg-gold rounded-full absolute bottom-[30%] left-[15%] shadow-[0_0_8px_rgba(201,168,76,0.8)]"
        />
      </div>

      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 12, delay: 0.5 }}
        className="z-10 flex flex-col items-center"
      >
        <VanyaMascot
          size="lg"
          variant="cub"
          className="mb-8 border-gold border-4 shadow-[0_0_30px_rgba(201,168,76,0.3)]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        className="z-10 flex flex-col items-center"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-gold text-center mb-2 font-serif tracking-wide drop-shadow-md">
          Karunada-Vanya
        </h1>
        <h2 className="text-2xl font-bold text-gold opacity-90 mb-12 font-serif tracking-widest">
          ಕರ್ನಾಡ-ವನ್ಯ
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5 }}
          className="flex space-x-6 mb-12 opacity-80 mix-blend-screen"
        >
          <span className="text-4xl blur-[1px]">🐅</span>
          <span className="text-4xl blur-[1px]">🐘</span>
          <span className="text-4xl blur-[1px]">🦚</span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-12 w-full text-center z-10"
      >
        <p className="italic text-secondary-brand font-serif text-lg tracking-widest opacity-80">
          Educate. Coexist. Protect.
        </p>
      </motion.div>

      {/* Circular reveal overlay at the end */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 0, 50] }}
        transition={{ duration: 4.5, times: [0, 0.9, 1] }}
        className="absolute w-10 h-10 bg-dark-forest rounded-full z-20 pointer-events-none"
      />
    </div>
  );
}
