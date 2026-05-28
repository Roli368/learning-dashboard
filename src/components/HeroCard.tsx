"use client";

import { motion } from "framer-motion";

export default function HeroCard() {
  return (
    <motion.article
  variants={{
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  }}
  transition={{
    type: "spring",
    stiffness: 300,
    damping: 20,
  }}
  whileHover={{ scale: 1.02 }}
      className="col-span-2 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-xl"
    >
      <div className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">
          Welcome back, Roli 👋
        </h1>

        <p className="text-white/60">
          You’ve maintained a 7 day learning streak.
        </p>
      </div>

      <div className="mt-8 flex items-center gap-3">
        <div className="h-3 w-3 rounded-full bg-green-400" />

        <span className="text-sm text-white/70">
          Productivity increasing
        </span>
      </div>
    </motion.article>
  );
}