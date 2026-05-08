"use client";

import { motion } from 'framer-motion';

interface HeroSavingsProps {
  savings: number;
}

export function HeroSavings({ savings }: HeroSavingsProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">
          Potential Annual Savings
        </h2>
        <div className="savings-hero">
          ${(savings * 12).toLocaleString()}
        </div>
        <p className="text-muted-foreground mt-4 text-lg">
          That&apos;s <span className="text-white font-medium">${savings.toLocaleString()}/mo</span> you&apos;re currently leaving on the table.
        </p>
      </motion.div>
    </div>
  );
}
