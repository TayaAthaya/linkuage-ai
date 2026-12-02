"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, QrCode, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonationModal from "@/components/DonationModal";
import RadialSidebar from "@/components/RadialSidebar";

export default function SupportPage() {
  const [showDonation, setShowDonation] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F4EE] dark:bg-[#161513] text-[#1F1B16] dark:text-[#EFE9DE]">
      <Navbar onDonate={() => setShowDonation(true)} />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-28 pb-20 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#5E554A] dark:text-[#AAA398] hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] transition-colors"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          <span>Kembali</span>
        </Link>

        <header className="space-y-2">
          <h1 className="font-display text-3xl font-medium tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]">
            Dukung Linkuage
          </h1>
          <p className="text-sm sm:text-base text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
            Linkuage gratis untuk semua. Jika layanan ini bermanfaat bagimu, kamu dapat mendukung pengembangannya melalui donasi sukarela.
          </p>
        </header>

        <section className="surface-card p-6 sm:p-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#C2410C]">
            <Heart size={16} strokeWidth={1.5} />
            <span>Donasi sukarela via QRIS</span>
          </div>

          <h2 className="font-display text-xl font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
            Pindai kode QRIS
          </h2>
          <p className="text-sm text-[#5E554A] dark:text-[#AAA398] max-w-md mx-auto leading-relaxed">
            Gunakan aplikasi dompet digital atau m-banking apa pun dengan nominal bebas sesuai keikhlasanmu.
          </p>

          <div className="bg-[#EFE9DF]/60 dark:bg-[#262421] rounded-[12px] p-8 flex flex-col items-center mx-auto max-w-xs border border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08]">
            <div className="w-40 h-40 bg-white rounded-[8px] flex items-center justify-center border border-[#1F1B16]/[0.08]">
              <QrCode size={108} strokeWidth={1.4} className="text-[#1F1B16]" />
            </div>
            <p className="text-xs font-medium text-[#1F1B16] dark:text-[#EFE9DE] mt-3">
              QRIS resmi segera tersedia
            </p>
          </div>

          <div className="space-y-1 text-xs text-[#7B7266] dark:text-[#8A847A]">
            <p>Didukung oleh GoPay, OVO, Dana, ShopeePay, BCA Mobile, dan aplikasi QRIS lainnya</p>
            <p>Donasi tidak memengaruhi akses atau batas fitur Linkuage</p>
          </div>
        </section>

        <section className="surface-card p-5 flex items-start gap-3">
          <Shield size={18} strokeWidth={1.5} className="text-[#5E554A] dark:text-[#AAA398] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-medium text-sm text-[#1F1B16] dark:text-[#EFE9DE]">
              Transparansi donasi
            </h3>
            <p className="text-xs sm:text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
              Dana donasi digunakan untuk biaya operasional server, pemrosesan AI, dan pemeliharaan layanan. Linkuage tetap terbuka sepenuhnya tanpa syarat donasi.
            </p>
          </div>
        </section>
      </main>
      <Footer onDonate={() => setShowDonation(true)} />
      <RadialSidebar onDonate={() => setShowDonation(true)} />
      <DonationModal isOpen={showDonation} onClose={() => setShowDonation(false)} />
    </div>
  );
}
