import { useApp } from "../store/AppContext";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { useEffect, useState } from "react";

// Vanya avatar image
const VANYA_FACE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCY3Sn-hlBodNg0dGzyX5YGqxxwdZajZDZ2tAA4TbKKoz7y5P1KPIK37tFTglVTwXD47thPskUkTeb9-w4Od3Yd3MzqwhdpzSLddxMXB24Vhnv9SByDfgaxxMSXyOEWTQWgx4vBeGuDOIK25GKFLTedBycwAOTvfPz5LL01GujSn2bdg8sKCifHh9-U6fanKY2lcdJa1lxPMBCXoYJu3MjojJqSW6fXRbJCxghSPhuZ24TYmWdACk2L_hnAmnAEGpFvqk8gtAj27OL0";
const VANYA_CUB =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCVl2k8ZRfeCyJhldDiIW2Ji13jjAxvkvr6WkWC7xx9fULJ-QXxNoiQPxML7zLB2Azow_Y2RIbFxgAoia2r4jUycRx2Q1uvso0tZwp2GI1gmkdNDjvQdFMk5hz8qoU9dED5yiAf2nekg6LODOliszTP5CBvRDh0fDv6BnVcpW4f7CZRCXlpLfHaQuVEp-pqpR7rkYbnNqXzcmMRLI7kn-znniXhxcK1h0nzf0tQBq2B8LWfs954W7OYRgkXn9KL_1xV73HYhWp-EnLC";

interface VanyaMascotProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  variant?: "face" | "cub";
  animateIdle?: boolean;
}

export function VanyaMascot({
  size = "md",
  className,
  variant = "face",
  animateIdle = true,
}: VanyaMascotProps) {
  const sizes = {
    sm: "w-12 h-12",
    md: "w-24 h-24",
    lg: "w-48 h-48 border-4",
  };

  const imgSrc = variant === "cub" ? VANYA_CUB : VANYA_FACE;

  return (
    <motion.div
      animate={animateIdle ? { y: [0, -4, 0] } : {}}
      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      className={cn(
        `relative rounded-full bg-surface-container border-2 border-gold shadow-lg overflow-hidden flex items-center justify-center`,
        sizes[size],
        className,
      )}
    >
      <img
        src={imgSrc}
        alt="Vanya Mascot"
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
}

export function GlobalVanya() {
  const { vanyaMessage } = useApp();

  return (
    <AnimatePresence>
      {vanyaMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-24 right-4 z-[100] flex flex-col items-end pointer-events-none"
        >
          <div className="bg-cream text-dark-forest p-3 rounded-2xl rounded-br-none shadow-xl mb-2 max-w-[200px] border border-gold/30">
            <p className="text-sm font-bold leading-snug">{vanyaMessage}</p>
          </div>
          <VanyaMascot
            size="sm"
            variant="cub"
            className="shadow-[0_4px_12px_rgba(201,168,76,0.3)] pointer-events-auto cursor-help"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
