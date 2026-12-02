"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Shield, Sparkles, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonationModal from "@/components/DonationModal";
import RadialSidebar from "@/components/RadialSidebar";

export default function AboutPage() {
  const [showDonation, setShowDonation] = useState(false);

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

        <header className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]">
            Tentang Linkuage
          </h1>
          <p className="text-base text-[#C2410C] dark:text-[#FB923C] font-medium">
            Speak casually. Sound professionally.
          </p>
        </header>

        <div className="space-y-6">
          <section className="surface-card p-6 space-y-3">
            <h2 className="font-display text-lg font-medium text-[#1F1B16] dark:text-[#EFE9DE] flex items-center gap-2">
              <Sparkles size={18} strokeWidth={1.5} className="text-[#5E554A] dark:text-[#AAA398]" />
              <span>Apa itu Linkuage</span>
            </h2>
            <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
              Linkuage adalah platform AI language transformation yang membantu pengguna mengubah bahasa sehari-hari, informal, slang, atau campuran Indonesia–Inggris menjadi komunikasi yang lebih jelas, rapi, dan sesuai konteks. Fokus utamanya adalah style transfer: memperbaiki struktur dan tingkat formalitas sambil mempertahankan maksud aslimu.
            </p>
          </section>

          <section className="surface-card p-6 space-y-4">
            <h2 className="font-display text-lg font-medium text-[#1F1B16] dark:text-[#EFE9DE] flex items-center gap-2">
              <Globe size={18} strokeWidth={1.5} className="text-[#5E554A] dark:text-[#AAA398]" />
              <span>Misi kami</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#5E554A] dark:text-[#AAA398]">
              {[
                "Menyederhanakan proses mengubah bahasa informal menjadi komunikasi yang sesuai konteks",
                "Mendukung penggunaan Bahasa Indonesia dan English serta input campuran",
                "Memberikan tiga alternatif gaya bahasa, bukan satu hasil yang memaksa",
                "Menjaga makna, angka, nama, dan fakta asli pengguna tanpa menambah klaim baru",
                "Mengupayakan akses gratis melalui donasi sukarela QRIS",
              ].map((item, i) => (
                <li key={item} className="flex items-start gap-3 leading-relaxed">
                  <span className="font-mono tabular text-xs text-[#C2410C] dark:text-[#FB923C] pt-0.5">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card p-6 space-y-4">
            <h2 className="font-display text-lg font-medium text-[#1F1B16] dark:text-[#EFE9DE] flex items-center gap-2">
              <Shield size={18} strokeWidth={1.5} className="text-[#5E554A] dark:text-[#AAA398]" />
              <span>Prinsip produk</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { title: "Professional, not pretentious", desc: "Bahasa rapi tanpa jargon berlebihan" },
                { title: "Playful, not childish", desc: "Ramah dan ringan, tetapi tetap kredibel" },
                { title: "Confident, not exaggerated", desc: "Tidak menambahkan klaim atau pencapaian" },
                { title: "Authentic, not artificial", desc: "Hasil tetap terdengar alami" },
                { title: "Simple, not simplistic", desc: "Antarmuka ringkas dengan kontrol yang cukup" },
              ].map((p) => (
                <div key={p.title} className="bg-[#EFE9DF]/60 dark:bg-[#262421] rounded-[10px] p-4 space-y-1">
                  <h3 className="font-medium text-sm text-[#1F1B16] dark:text-[#EFE9DE]">{p.title}</h3>
                  <p className="text-xs text-[#5E554A] dark:text-[#AAA398]">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card p-6 space-y-4">
            <h2 className="font-display text-lg font-medium text-[#1F1B16] dark:text-[#EFE9DE] flex items-center gap-2">
              <Heart size={18} strokeWidth={1.5} className="text-[#C2410C]" />
              <span>Dukungan</span>
            </h2>
            <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
              Linkuage gratis untuk semua orang. Operasional produk didukung melalui donasi sukarela dari pengguna yang merasa terbantu.
            </p>
            <button
              type="button"
              onClick={() => setShowDonation(true)}
              className="btn-primary gap-2"
            >
              <Heart size={16} strokeWidth={1.5} />
              <span>Dukung Linkuage</span>
            </button>
          </section>
        </div>
      </main>
      <Footer onDonate={() => setShowDonation(true)} />
      <RadialSidebar onDonate={() => setShowDonation(true)} />
      <DonationModal isOpen={showDonation} onClose={() => setShowDonation(false)} />
    </div>
  );
}
