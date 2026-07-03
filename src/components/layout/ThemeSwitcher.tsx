"use client";

import React, { useState } from "react";
import { useTheme } from "@/lib/theme/ThemeProvider";
import { Sliders, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeSwitcher() {
  const { theme, setTheme, allPresets } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute bottom-16 right-0 w-72 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-2xl p-4 space-y-3 max-h-[350px] overflow-y-auto"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">Presets Demo Switcher</p>
              <p className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>Select any preset to swap branding instantly</p>
            </div>
            <div className="space-y-1.5">
              {allPresets.map((preset) => {
                const isActive = theme.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => setTheme(preset.id)}
                    className={cn(
                      "w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-medium text-left transition-all",
                      isActive
                        ? "bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                        : "hover:bg-[var(--color-surface-hover)]"
                    )}
                    style={{ color: isActive ? undefined : "var(--color-text-secondary)" }}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded-full border border-black/10 flex-shrink-0"
                        style={{ backgroundColor: preset.colors.primary }}
                      />
                      <span>{preset.name}</span>
                    </div>
                    {isActive && <Check size={14} />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center shadow-lg shadow-black/20 hover:scale-105 transition-all"
        aria-label="Switch industry theme"
      >
        <Sliders size={20} />
      </button>
    </div>
  );
}
