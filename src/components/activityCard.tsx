"use client";

import { motion } from "framer-motion";

export default function ActivityCard() {
  const bars = [40, 70, 30, 90, 60, 50, 80];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.1,
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      whileHover={{ scale: 1.02 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <h2 className="text-lg font-semibold">
        Weekly Activity
      </h2>

      <div className="mt-6 flex h-40 items-end gap-2">
        {bars.map((height, index) => (
          <motion.div
            key={index}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{
              delay: index * 0.05,
              duration: 0.5,
            }}
            className="flex-1 w-full rounded-full bg-gradient-to-t from-blue-500 to-cyan-300"
          />
        ))}
      </div>
    </motion.article>
  );
}