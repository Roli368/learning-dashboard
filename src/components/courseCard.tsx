"use client";

import { motion } from "framer-motion";
import { icons } from "lucide-react";

interface Props {
  title: string;
  progress: number;
  icon_name: string;
}

export default function CourseCard({
  title,
  progress,
  icon_name,
}: Props) {
  const IconComponent = icons[icon_name as keyof typeof icons] || icons.BookOpen;
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.02,
        borderColor: "rgba(255,255,255,0.2)",
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="relative overflow-hidden rounded-3xl border hover:border-white/20 border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br hover:border-white/20 from-violet-500/10 to-cyan-400/5" />

      <div className="relative z-10">
        
        <div className="mb-6 flex items-center hover:border-white/20 justify-between">
          <div className="rounded-2xl bg-white/10 p-3">
            <IconComponent size={20} />
          </div>

          <span className="text-sm text-white/50">
            Active
          </span>
        </div>

        <h3 className="text-lg font-semibold hover:border-white/20 tracking-tight">
          {title}
        </h3>

        <div className="mt-6">
          <div className="h-2 overflow-hidden hover:border-white/20 rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 0.2,
              }}
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
            />
          </div>

          <div className="mt-3 flex items-center hover:border-white/20 justify-between">
            <p className="text-sm hover:border-white/20 text-white/60">
              Progress
            </p>

            <p className="text-sm hover:border-white/20  font-medium">
              {progress}%
            </p>
          </div>
        </div>

      </div>
    </motion.article>
  );
}