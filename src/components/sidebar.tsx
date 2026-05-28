"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Home, BookOpen, Settings } from "lucide-react";

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState("home");

  const navItems = [
    { id: "home", icon: Home },
    { id: "courses", icon: BookOpen },
    { id: "settings", icon: Settings },
  ];

  return (
    <nav className="z-50 border-white/10 bg-white/[0.03] backdrop-blur-xl md:w-20 md:border-r md:h-screen flex md:flex-col fixed md:relative bottom-0 w-full md:bottom-auto border-t md:border-t-0">
      <div className="flex md:flex-col items-center justify-around md:justify-start gap-2 md:gap-8 py-4 md:py-8 w-full">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex items-center justify-center p-3 rounded-xl transition-colors ${
                isActive ? "text-white" : "text-white/50 hover:text-white/80"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-sidebar-tab"
                  className="absolute inset-0 rounded-xl bg-white/10"
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
              <Icon size={24} className="relative z-10" />
            </button>
          );
        })}
      </div>
    </nav>
  );
}