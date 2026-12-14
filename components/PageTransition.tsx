"use client";

import { useEffect } from "react";
import { motion } from "motion/react";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Enable silky wheel smoothness only on non-touch fine-pointer devices without fighting native touch scroll
    if (typeof window === "undefined") return;
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0.94, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col overflow-x-clip"
    >
      {children}
    </motion.div>
  );
}
