"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import {
  Sparkles,
  BookOpen,
  User,
  HelpCircle,
  Sun,
  Moon,
  Heart,
  X,
  Compass,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface RadialSidebarProps {
  onDonate: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function RadialSidebar({ onDonate }: RadialSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { theme, toggle } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const dialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent | TouchEvent) {
      if (dialRef.current && !dialRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setHoveredId(null);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
        setHoveredId(null);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleNavigate = (href: string) => {
    setIsOpen(false);
    setHoveredId(null);

    if (href.startsWith("/#") && pathname === "/") {
      const targetId = href.replace("/#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        setTimeout(() => {
          elem.scrollIntoView({ behavior: "smooth" });
        }, 120);
        return;
      }
    }

    setTimeout(() => {
      router.push(href);
    }, 120);
  };

  // Compact radius so the entire radial cluster fits cleanly in the bottom-right corner
  const orbitRadius = 68;

  const items = [
    {
      id: "translator",
      label: "Translator Workspace",
      icon: Sparkles,
      angle: 270, // Top (12 o'clock)
      tooltipPos: "bottom-12 left-1/2 -translate-x-1/2",
      action: () => handleNavigate("/translator"),
      isActive: pathname === "/translator",
    },
    {
      id: "how-it-works",
      label: "Cara Kerja",
      icon: BookOpen,
      angle: 330, // Top-Right (2 o'clock)
      tooltipPos: "right-12 top-1/2 -translate-y-1/2",
      action: () => handleNavigate("/#how-it-works"),
      isActive: false,
    },
    {
      id: "donate",
      label: "Dukungan Linkuage",
      icon: Heart,
      angle: 30, // Bottom-Right (4 o'clock)
      tooltipPos: "right-12 top-1/2 -translate-y-1/2",
      action: () => {
        setIsOpen(false);
        setHoveredId(null);
        setTimeout(onDonate, 140);
      },
      isActive: pathname === "/support",
    },
    {
      id: "about",
      label: "Tentang Linkuage",
      icon: User,
      angle: 90, // Bottom (6 o'clock)
      tooltipPos: "right-12 top-1/2 -translate-y-1/2",
      action: () => handleNavigate("/about"),
      isActive: pathname === "/about",
    },
    {
      id: "theme",
      label: theme === "dark" ? "Mode Terang" : "Mode Gelap",
      icon: theme === "dark" ? Sun : Moon,
      angle: 150, // Bottom-Left (8 o'clock)
      tooltipPos: "right-12 top-1/2 -translate-y-1/2",
      action: toggle,
      isActive: false,
    },
    {
      id: "faq",
      label: "FAQ",
      icon: HelpCircle,
      angle: 210, // Top-Left (10 o'clock)
      tooltipPos: "right-12 top-1/2 -translate-y-1/2",
      action: () => handleNavigate("/#faq"),
      isActive: false,
    },
  ];

  return (
    /* Fixed 48x48 anchor locked permanently to bottom-6 right-6 so the closed button NEVER shifts position */
    <div
      ref={dialRef}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 pointer-events-none select-none"
    >
      {/* 1. Closed State: Floating Trigger Button anchored at bottom-0 right-0 */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="radial-trigger"
            type="button"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            whileTap={{ scale: 0.96 }}
            className="absolute inset-0 w-12 h-12 rounded-full pointer-events-auto flex items-center justify-center bg-[#C2410C] hover:bg-[#9A3412] text-white border border-[#1F1B16]/10 dark:border-[#EFE9DE]/15 shadow-lg shadow-black/15 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
            aria-label="Buka menu navigasi"
          >
            <Compass size={20} strokeWidth={1.75} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. Open State: Compact Floating Radial Popup shifted UP & LEFT (100px from viewport bottom & right) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="radial-popup"
            initial={{ opacity: 0, scale: 0.5, x: 52, y: 52 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, x: 52, y: 52 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="absolute bottom-[76px] right-[76px] w-0 h-0 flex items-center justify-center pointer-events-auto"
          >
            {/* Quiet circular orbit track */}
            <div
              style={{ width: orbitRadius * 2, height: orbitRadius * 2 }}
              className="absolute rounded-full border border-dashed border-[#1F1B16]/20 dark:border-[#EFE9DE]/20 bg-[#FDFBF7]/85 dark:bg-[#1C1A18]/85 backdrop-blur-sm shadow-lg shadow-black/10 pointer-events-none"
            />

            {/* 6 Orbiting Menu Items */}
            {items.map((item, idx) => {
              const rad = (item.angle * Math.PI) / 180;
              const x = Math.round(orbitRadius * Math.cos(rad));
              const y = Math.round(orbitRadius * Math.sin(rad));

              const isHovered = hoveredId === item.id;
              const isSelected = !hoveredId && item.isActive;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
                  animate={{ opacity: 1, scale: 1, x, y }}
                  exit={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: idx * 0.025,
                    ease: EASE_OUT,
                  }}
                  className="absolute flex items-center justify-center"
                >
                  <button
                    type="button"
                    onClick={item.action}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onTouchStart={() => setHoveredId(item.id)}
                    onFocus={() => setHoveredId(item.id)}
                    onBlur={() => setHoveredId(null)}
                    className={`relative w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-[background-color,border-color,color,transform] duration-150 ease-unslop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] ${
                      isHovered
                        ? "bg-[#C2410C] text-white border border-[#C2410C] shadow-md z-20"
                        : isSelected
                          ? "bg-[#262421] text-[#FB923C] border border-[#C2410C] shadow-md z-10"
                          : "bg-[#262421] text-[#EFE9DE] border border-[#EFE9DE]/15 shadow-md z-10"
                    }`}
                    aria-label={item.label}
                  >
                    <item.icon size={17} strokeWidth={1.6} />

                    {/* Single Tooltip on Hover/Focus */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.12, ease: EASE_OUT }}
                          className={`hidden sm:block absolute whitespace-nowrap bg-[#1F1B16] dark:bg-[#EFE9DE] text-[#EFE9DE] dark:text-[#1F1B16] text-xs font-medium py-1 px-2.5 rounded-[6px] shadow-md pointer-events-none z-30 ${item.tooltipPos}`}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.div>
              );
            })}

            {/* Central Orange Close (X) Button */}
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setHoveredId(null);
              }}
              className="relative z-20 w-12 h-12 rounded-full bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.96] text-white flex items-center justify-center shadow-lg shadow-black/20 border border-white/25 cursor-pointer transition-[background-color,transform] duration-150 ease-unslop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              aria-label="Tutup menu navigasi"
            >
              <X size={20} strokeWidth={2} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
