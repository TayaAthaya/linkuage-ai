"use client";

import Link from "next/link";
import { Heart, Sun, Moon, ArrowRight } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface NavbarProps {
  onDonate: () => void;
}

export default function Navbar({ onDonate }: NavbarProps) {
  const { theme, toggle } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-[#F7F4EE]/92 dark:bg-[#161513]/92 backdrop-blur-md border-b border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] transition-colors duration-150">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Flat Editorial Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] rounded-lg"
        >
          <span className="w-7 h-7 rounded-[8px] bg-[#C2410C] flex items-center justify-center text-white font-display font-semibold text-sm">
            L
          </span>
          <span className="font-display font-semibold text-lg tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]">
            Linkuage
          </span>
        </Link>

        {/* Quiet Chrome Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="w-9 h-9 rounded-[8px] flex items-center justify-center text-[#5E554A] dark:text-[#AAA398] hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] hover:bg-[#EFE9DF] dark:hover:bg-[#262421] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
            aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
          >
            {theme === "dark" ? (
              <Sun size={18} strokeWidth={1.5} />
            ) : (
              <Moon size={18} strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={onDonate}
            className="btn-ghost h-9 px-3 text-xs sm:text-sm gap-1.5"
          >
            <Heart size={16} strokeWidth={1.5} className="text-[#C2410C]" />
            <span className="hidden sm:inline">Dukung Linkuage</span>
            <span className="sm:hidden">Dukung</span>
          </button>

          <Link
            href="/translator"
            className="inline-flex items-center justify-center h-9 px-4 rounded-[8px] bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-xs sm:text-sm gap-1.5 transition-[background-color,transform] duration-150 ease-unslop active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
          >
            <span>Coba Sekarang</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
