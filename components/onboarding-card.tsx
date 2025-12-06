"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface OnboardingCardProps {
  children: ReactNode;
  className?: string;
}

export function OnboardingCard({ children, className = "" }: OnboardingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className={`w-full max-w-2xl rounded-lg border bg-card p-8 shadow-lg ${className}`}
    >
      {children}
    </motion.div>
  );
}
