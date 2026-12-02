"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonationModal from "@/components/DonationModal";
import RadialSidebar from "@/components/RadialSidebar";

export default function TermsPage() {
  const [showDonation, setShowDonation] = useState(false);

  const sections = [
    {
      title: "1. Penggunaan layanan",
      content:
        "Linkuage disediakan sebagai layanan gratis untuk membantu mengubah gaya bahasa teks. Layanan ini hanya untuk komunikasi yang sah dan tidak boleh digunakan untuk menghasilkan konten yang melanggar hukum, menipu, atau berbahaya.",
    },
    {
      title: "2. Batas penggunaan",
      content:
        "Terdapat batas harian untuk penggunaan anonim guna menjaga ketersediaan layanan dan mengendalikan biaya komputasi. Upaya melewati batas ini secara otomatis tidak diperkenankan.",
    },
    {
      title: "3. Tanggung jawab pengguna",
      content:
        "Pengguna bertanggung jawab penuh atas teks yang dimasukkan. Jangan memasukkan data pribadi sensitif, rahasia perusahaan, atau konten yang melanggar hak pihak ketiga.",
    },
    {
      title: "4. Akurasi hasil",
      content:
        "Linkuage menggunakan pemrosesan AI untuk rewriting gaya bahasa. Kami menyarankan pengguna untuk selalu meninjau hasil sebelum mengirimkannya.",
    },
    {
      title: "5. Donasi sukarela",
      content:
        "Donasi bersifat sukarela dan tidak wajib. Berdonasi tidak membuka fitur eksklusif atau menaikkan batas kuota harian.",
    },
    {
      title: "6. Perubahan layanan",
      content:
        "Pengelola berhak memperbarui, membatasi, atau menghentikan layanan sewaktu-waktu untuk pemeliharaan atau pengendalian biaya.",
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
            Ketentuan Penggunaan
          </h1>
          <p className="text-xs font-mono tabular text-[#7B7266] dark:text-[#8A847A]">
            Diperbarui 24 November 2026
          </p>
        </header>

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
