"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, QrCode, Check } from "lucide-react";

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function DonationModal({ isOpen, onClose }: DonationModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="absolute inset-0 bg-[#12110F]/60 backdrop-blur-[2px]"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="relative w-full max-w-md bg-[#FDFBF7] dark:bg-[#1C1A18] rounded-2xl p-6 border border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] shadow-xl text-[#1F1B16] dark:text-[#EFE9DE] z-10"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-[8px] flex items-center justify-center hover:bg-[#EFE9DF] dark:hover:bg-[#262421] text-[#5E554A] dark:text-[#AAA398] transition-colors"
              aria-label="Tutup modal"
            >
              <X size={18} strokeWidth={1.5} />
            </button>

            <div className="space-y-5">
              <div className="space-y-2 pr-8">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#C2410C]">
                  <Heart size={16} strokeWidth={1.5} />
                  <span>Dukungan sukarela</span>
                </div>
                <h2
                  id="donation-modal-title"
                  className="font-display text-xl font-medium text-[#1F1B16] dark:text-[#EFE9DE]"
                >
                  Bantu Linkuage tetap gratis
                </h2>
                <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                  Jika Linkuage bermanfaat, kamu dapat mendukung biaya server dan AI melalui donasi sukarela. Berapa pun nominalnya sangat membantu.
                </p>
              </div>

              <div className="bg-[#EFE9DF]/60 dark:bg-[#262421] rounded-[10px] p-5 border border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] flex flex-col items-center text-center">
                <div className="w-36 h-36 bg-white rounded-[8px] p-3 flex flex-col items-center justify-center border border-[#1F1B16]/[0.08]">
                  <QrCode size={96} strokeWidth={1.4} className="text-[#1F1B16]" />
                </div>
                <p className="text-xs font-medium text-[#1F1B16] dark:text-[#EFE9DE] mt-3">
                  QRIS resmi segera tersedia
                </p>
                <p className="text-xs text-[#7B7266] dark:text-[#8A847A] mt-1">
                  Mendukung GoPay, OVO, Dana, ShopeePay, dan m-banking
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-primary w-full gap-2"
                >
                  <Check size={16} strokeWidth={1.5} />
                  <span>Saya sudah berdonasi</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-ghost w-full"
                >
                  Nanti saja
                </button>
              </div>

              <p className="text-xs text-[#7B7266] dark:text-[#8A847A] text-center">
                Donasi tidak memengaruhi batas kuota atau membuka fitur khusus
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
