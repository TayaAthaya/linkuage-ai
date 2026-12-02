"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonationModal from "@/components/DonationModal";
import RadialSidebar from "@/components/RadialSidebar";

export default function PrivacyPage() {
  const [showDonation, setShowDonation] = useState(false);

  const sections = [
    {
      title: "Teks yang kamu masukkan",
      content:
        "Linkuage tidak menyimpan teks input atau hasil transformasi dalam database aplikasi kami. Teks dikirim sementara ke penyedia AI untuk diproses dan langsung dikembalikan ke browsermu.",
    },
    {
      title: "Identifier anonim",
      content:
        "Untuk membatasi penggunaan harian dan mencegah penyalahgunaan, kami menggunakan identifier anonim berbasis IP address. Identifier ini tidak dikaitkan dengan identitas pribadimu dan hanya digunakan untuk menghitung batas penggunaan harian.",
    },
    {
      title: "Metadata operasional",
      content:
        "Kami mencatat metadata teknis agregat seperti jumlah transformasi, latensi, dan tingkat error untuk memantau ketersediaan layanan. Metadata ini tidak mengandung isi teks.",
    },
    {
      title: "Penyedia AI pihak ketiga",
      content:
        "Teks yang dikirim akan diproses sementara oleh penyedia AI pihak ketiga. Praktik retensi data mengikuti kebijakan privasi penyedia tersebut. Hindari mengirimkan informasi rahasia atau sensitif.",
    },
    {
      title: "Penyimpanan lokal browser",
      content:
        "Kami menggunakan localStorage hanya untuk menyimpan preferensi tema (terang atau gelap). Tidak ada cookie pelacak lintas situs.",
    },
    {
      title: "Pertanyaan terkait privasi",
      content:
        "Jika ada pertanyaan mengenai kebijakan privasi ini, kamu dapat meninjaunya kembali melalui halaman Dukungan.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F4EE] dark:bg-[#161513] text-[#1F1B16] dark:text-[#EFE9DE]">
      <Navbar onDonate={() => setShowDonation(true)} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 pb-20 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#5E554A] dark:text-[#AAA398] hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] transition-colors"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          <span>Kembali</span>
        </Link>

        <header className="space-y-1">
          <h1 className="font-display text-3xl font-medium tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]">
            Kebijakan Privasi
          </h1>
          <p className="text-xs font-mono tabular text-[#7B7266] dark:text-[#8A847A]">
            Diperbarui 24 November 2026
          </p>
        </header>

        <div className="surface-card p-5 border-[#C2410C]/30 bg-[#EFE9DF]/50 dark:bg-[#262421]">
          <p className="text-sm text-[#1F1B16] dark:text-[#EFE9DE] leading-relaxed">
            Ringkasan: Linkuage tidak menyimpan teks transformasi dalam riwayat akun atau database aplikasi. Teks dikirim sementara ke penyedia AI untuk diproses; praktik retensi penyedia mengikuti kebijakan yang berlaku.
          </p>
        </div>

        <div className="surface-card divide-y divide-[#1F1B16]/[0.08] dark:divide-[#EFE9DE]/[0.08]">
          {sections.map((s, i) => (
            <section key={i} className="p-5 sm:p-6 space-y-2">
              <h2 className="font-display text-base font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                {s.title}
              </h2>
              <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                {s.content}
              </p>
            </section>
          ))}
        </div>
      </main>
      <Footer onDonate={() => setShowDonation(true)} />
      <RadialSidebar onDonate={() => setShowDonation(true)} />
      <DonationModal isOpen={showDonation} onClose={() => setShowDonation(false)} />
    </div>
  );
}
