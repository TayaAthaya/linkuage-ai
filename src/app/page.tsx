"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  ShieldCheck,
  Zap,
  Users,
  GraduationCap,
  Briefcase,
  MessageSquare,
  Heart,
  ChevronDown,
  DatabaseZap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonationModal from "@/components/DonationModal";
import RadialSidebar from "@/components/RadialSidebar";
import WordReveal from "@/components/WordReveal";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const REAL_EXAMPLES = [
  {
    persona: "Mahasiswa ke Dosen",
    contextLabel: "Academic · Formal",
    input:
      "Pak mau tanya, tugas yang kemarin deadline-nya diperpanjang ga ya? Soalnya kelompok kami ada kendala teknis.",
    natural:
      "Selamat siang Pak, mohon izin bertanya apakah tenggat waktu tugas kemarin terdapat perpanjangan? Kelompok kami sempat mengalami kendala teknis.",
    professional:
      "Yth. Bapak Dosen, mohon izin mengonfirmasi perihal batas akhir pengumpulan tugas kemarin, apakah memungkinkan untuk diberikan perpanjangan mengingat kelompok kami menghadapi kendala teknis pada proses pengerjaan.",
    corporate:
      "Dengan hormat, sehubungan dengan penugasan sebelumnya, kami memohon konfirmasi mengenai kemungkinan penyesuaian tenggat waktu dikarenakan adanya kendala teknis yang dihadapi oleh tim kami.",
  },
  {
    persona: "Pencari Magang",
    contextLabel: "Career · LinkedIn",
    input:
      "Gue seneng banget akhirnya keterima magang di tech company impian! Makasih ya buat temen-temen yg udah bantuin mock interview.",
    natural:
      "Sangat bersyukur akhirnya mendapatkan kesempatan magang di perusahaan teknologi impian. Terima kasih banyak untuk rekan-rekan yang telah mendampingi sesi latihan wawancara.",
    professional:
      "Saya dengan senang hati membagikan kabar bahwa saya telah terpilih untuk mengikuti program magang di perusahaan teknologi impian saya. Apresiasi tulus saya sampaikan kepada seluruh rekan yang telah meluangkan waktu membantu persiapan wawancara.",
    corporate:
      "Sebuah kehormatan bagi saya untuk memulai babak baru melalui program magang di industri teknologi. Terima kasih mendalam kepada jejaring dan rekan sejawat atas arahan serta bimbingan berharga selama proses seleksi berlangsung.",
  },
  {
    persona: "Aktivis Organisasi",
    contextLabel: "Organization · Corporate",
    input:
      "Btw rapat besok malam fix jam 8 ya, jangan pada telat soalnya mau bahas dana sponsor yg belum cair.",
    natural:
      "Mengingatkan kembali bahwa rapat koordinasi besok malam akan dimulai tepat pukul 20.00 WIB. Mohon hadir tepat waktu karena kita akan membahas tindak lanjut dana sponsorship.",
    professional:
      "Rekan-rekan panitia, pertemuan koordinasi besok malam dijadwalkan tepat pukul 20.00 WIB. Diharapkan kehadiran tepat waktu seluruh anggota guna membahas perkembangan dan pencairan dana sponsor kegiatan.",
    corporate:
      "Kepada seluruh jajaran panitia, agenda evaluasi dan koordinasi besok dijadwalkan pada pukul 20.00 WIB. Kehadiran tepat waktu sangat kami harapkan demi kelancaran konsolidasi realisasi anggaran sponsorship.",
  },
  {
    persona: "Young Professional",
    contextLabel: "Career · Corporate",
    input:
      "Sori banget ga bisa ikut meeting hari ini, jadwalnya bentrok sama client call. Nanti gue baca notulensinya aja.",
    natural:
      "Mohon maaf saya belum dapat bergabung pada pertemuan hari ini karena ada jadwal panggilan klien yang bersamaan. Saya akan segera meninjau notulensi setelahnya.",
    professional:
      "Mohon izin untuk berhalangan hadir pada rapat hari ini dikarenakan adanya pertemuan klien terjadwal pada waktu yang bersamaan. Saya akan mempelajari ringkasan rapat dan menindaklanjuti poin terkait.",
    corporate:
      "Dengan hormat saya menyampaikan permohonan dispensasi untuk tidak menghadiri sesi pertemuan hari ini karena bertepatan dengan komitmen klien prioritas. Saya akan meninjau notula resmi dan mengawal deliverable yang relevan.",
  },
];

const FAQS = [
  {
    q: "Apa bedanya Linkuage dengan penerjemah biasa",
    a: "Linkuage berfokus pada Natural Language Style Transfer untuk konteks Indonesia dan Inggris. Sistem tidak hanya menerjemahkan kata, melainkan menyusun ulang tingkat formalitas, struktur kalimat, dan kesopanan sesuai situasi tanpa menambah klaim baru.",
  },
  {
    q: "Apakah teks saya disimpan di server",
    a: "Tidak. Linkuage menerapkan pemrosesan stateless tanpa riwayat akun atau database penyimpanan teks. Input dikirim sementara ke penyedia AI untuk diproses lalu langsung dikembalikan ke browser.",
  },
  {
    q: "Apakah layanan ini gratis tanpa registrasi",
    a: "Ya. Semua fitur utama terbuka tanpa membuat akun atau berlangganan. Operasional layanan didukung oleh donasi sukarela QRIS dari pengguna.",
  },
  {
    q: "Bagaimana batas penggunaan harian diterapkan",
    a: "Penggunaan anonim memiliki batas harian sementara untuk menjaga ketersediaan layanan dan mengendalikan biaya komputasi. Kuota direset setiap hari tanpa memengaruhi kualitas hasil.",
  },
  {
    q: "Apakah input bahasa campuran Indonesia dan Inggris didukung",
    a: "Didukung. Kamu dapat memasukkan kalimat santai, singkatan chat, maupun campuran Indonesia dan Inggris untuk dirapikan menjadi teks yang konsisten.",
  },
];

export default function Home() {
  const [selectedDemo, setSelectedDemo] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showDonation, setShowDonation] = useState(false);
  const [activeToneTab, setActiveToneTab] = useState<"natural" | "professional" | "corporate">("professional");

  const copyText = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const activeDemo = REAL_EXAMPLES[selectedDemo];

  return (
    <div className="min-h-screen bg-[#F7F4EE] dark:bg-[#161513] text-[#1F1B16] dark:text-[#EFE9DE]">
      <Navbar onDonate={() => setShowDonation(true)} />

      {/* ======================================================== */}
      {/* 1. HERO SECTION — Editorial Split with Live Correspondence Preview */}
      {/* ======================================================== */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy (6 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="lg:col-span-6 space-y-6"
            >
              <h1 className="font-display text-[40px] sm:text-[52px] lg:text-[56px] font-medium leading-[1.06] tracking-[-0.025em] text-[#1F1B16] dark:text-[#EFE9DE]">
                Speak casually.
                <span className="block text-[#C2410C] dark:text-[#EA580C]">
                  Sound professionally
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#5E554A] dark:text-[#AAA398] max-w-[34rem] leading-[1.6]">
                Ubah draf bahasa sehari-hari, slang, atau campuran Indonesia–Inggris menjadi pesan untuk email kerja, dosen, LinkedIn, dan organisasi tanpa mengubah fakta aslimu.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/translator" className="btn-primary gap-2">
                  <span>Coba Sekarang</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </Link>

                <a href="#how-it-works" className="btn-secondary gap-2">
                  <span>Lihat Cara Kerja</span>
                </a>
              </div>
            </motion.div>

            {/* Right Moment: Authentic Correspondence Desk Card (6 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="surface-card p-6 space-y-5">
                {/* Header bar with real context meta */}
                <div className="flex items-center justify-between pb-4 border-b border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08]">
                  <span className="text-xs font-medium text-[#5E554A] dark:text-[#AAA398]">
                    Contoh transformasi langsung
                  </span>
                  <span className="font-mono tabular text-xs text-[#7B7266] dark:text-[#8A847A]">
                    Academic · Formal
                  </span>
                </div>

                {/* Casual Input */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#7B7266] dark:text-[#8A847A]">
                    <span>Draf awal</span>
                    <span className="font-mono tabular">81 karakter</span>
                  </div>
                  <div className="p-4 rounded-[10px] bg-[#EFE9DF]/70 dark:bg-[#262421] text-sm text-[#1F1B16] dark:text-[#EFE9DE] leading-relaxed">
                    Aku izin nggak bisa ikut rapat hari ini soalnya ada kelas yang bentrok. Nanti aku update hasilnya ya kalau udah ada.
                  </div>
                </div>

                {/* Three Output Tiers */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#7B7266] dark:text-[#8A847A]">
                    <span>Tiga alternatif gaya</span>
                    <span>Tanpa fakta tambahan</span>
                  </div>

                  <div className="divide-y divide-[#1F1B16]/[0.08] dark:divide-[#EFE9DE]/[0.08] rounded-[10px] border border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] bg-[#F7F4EE]/60 dark:bg-[#161513]/60">
                    <div className="p-3.5 space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono tabular text-[#7B7266] dark:text-[#8A847A]">01</span>
                        <span className="font-medium text-[#1F1B16] dark:text-[#EFE9DE]">Natural</span>
                      </div>
                      <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                        Mohon izin saya belum bisa mengikuti rapat hari ini karena ada kelas yang bersamaan. Saya akan memperbarui hasilnya setelah tersedia.
                      </p>
                    </div>

                    <div className="p-3.5 space-y-1 bg-[#FDFBF7] dark:bg-[#1C1A18]">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono tabular text-[#C2410C] dark:text-[#FB923C]">02</span>
                          <span className="font-medium text-[#C2410C] dark:text-[#FB923C]">Professional</span>
                        </div>
                        <span className="text-xs text-[#7B7266] dark:text-[#8A847A]">Direkomendasikan</span>
                      </div>
                      <p className="text-sm text-[#1F1B16] dark:text-[#EFE9DE] leading-relaxed">
                        Mohon izin untuk tidak dapat menghadiri rapat hari ini karena bertepatan dengan jadwal kuliah. Saya akan segera menyampaikan pembaruan hasilnya.
                      </p>
                    </div>

                    <div className="p-3.5 space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono tabular text-[#7B7266] dark:text-[#8A847A]">03</span>
                        <span className="font-medium text-[#1F1B16] dark:text-[#EFE9DE]">Extra Corporate</span>
                      </div>
                      <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                        Dengan hormat, saya memohon izin berhalangan hadir dalam agenda rapat hari ini dikarenakan benturan jadwal akademik. Pembaruan terkait akan saya sampaikan segera setelah tersedia.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. TRANSFORMATION LAB — Asymmetrical 60% / 40% Layout */}
      {/* ======================================================== */}
      <section className="py-20 px-4 sm:px-6 border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
              Laboratorium transformasi
            </p>
            <WordReveal
              text="Bandingkan Pesan Sebelum dan Sesudah Transformasi"
              className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]"
              highlightWords={["Sesudah"]}
            />
            <p className="text-sm sm:text-base text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
              Pilih skenario nyata di bawah untuk membandingkan perbedaan nada antara Natural, Professional, dan Extra Corporate.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* 60% Left Interactive Showcase (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="lg:col-span-7 surface-card p-6 flex flex-col justify-between"
            >
              <div className="space-y-5">
                {/* Persona Selector */}
                <div className="flex flex-wrap gap-2">
                  {REAL_EXAMPLES.map((item, i) => (
                    <button
                      key={item.persona}
                      type="button"
                      onClick={() => setSelectedDemo(i)}
                      className={`h-8 px-3 rounded-[8px] text-xs font-medium transition-colors duration-150 ${
                        selectedDemo === i
                          ? "bg-[#C2410C] text-white"
                          : "bg-[#EFE9DF] dark:bg-[#262421] text-[#5E554A] dark:text-[#AAA398] hover:text-[#1F1B16] dark:hover:text-[#EFE9DE]"
                      }`}
                    >
                      {item.persona}
                    </button>
                  ))}
                </div>

                {/* Meta Row */}
                <div className="flex items-center justify-between text-xs text-[#7B7266] dark:text-[#8A847A]">
                  <span>{activeDemo.contextLabel}</span>
                  <span className="font-mono tabular">
                    {selectedDemo + 1} / {REAL_EXAMPLES.length}
                  </span>
                </div>

                {/* Input Block */}
                <div className="p-4 rounded-[10px] bg-[#EFE9DF]/60 dark:bg-[#262421] space-y-1.5">
                  <span className="text-xs font-medium text-[#7B7266] dark:text-[#8A847A] block">
                    Pesan asli
                  </span>
                  <p className="text-sm text-[#1F1B16] dark:text-[#EFE9DE] leading-relaxed">
                    {activeDemo.input}
                  </p>
                </div>

                {/* Tone Switcher */}
                <div className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-[#EFE9DF] dark:bg-[#262421]">
                  {(
                    [
                      { key: "natural", label: "Natural" },
                      { key: "professional", label: "Professional" },
                      { key: "corporate", label: "Extra Corporate" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveToneTab(tab.key)}
                      className={`h-8 px-3 rounded-[8px] text-xs font-medium transition-colors duration-150 ${
                        activeToneTab === tab.key
                          ? "bg-[#FDFBF7] dark:bg-[#1C1A18] text-[#1F1B16] dark:text-[#EFE9DE] shadow-sm"
                          : "text-[#5E554A] dark:text-[#AAA398] hover:text-[#1F1B16] dark:hover:text-[#EFE9DE]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Output Block */}
                <div className="p-4 rounded-[10px] border border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] bg-[#FDFBF7] dark:bg-[#1C1A18] relative">
                  <p className="text-sm sm:text-base text-[#1F1B16] dark:text-[#EFE9DE] leading-relaxed pr-10">
                    {activeDemo[activeToneTab]}
                  </p>
                  <button
                    type="button"
                    onClick={() => copyText(activeDemo[activeToneTab], "demo-copy")}
                    className="absolute top-3 right-3 w-8 h-8 rounded-[8px] flex items-center justify-center hover:bg-[#EFE9DF] dark:hover:bg-[#262421] text-[#5E554A] dark:text-[#AAA398] transition-colors"
                    aria-label="Salin hasil contoh"
                  >
                    {copiedKey === "demo-copy" ? (
                      <Check size={16} strokeWidth={1.5} className="text-[#16A34A] dark:text-[#4CC38A]" />
                    ) : (
                      <Copy size={16} strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] flex items-center justify-between text-xs">
                <span className="text-[#7B7266] dark:text-[#8A847A]">
                  Coba langsung dengan draf milikmu
                </span>
                <Link
                  href="/translator"
                  className="font-medium text-[#C2410C] dark:text-[#FB923C] hover:underline inline-flex items-center gap-1"
                >
                  <span>Buka Translator</span>
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            </motion.div>

            {/* 40% Right Column (5 cols, 2 stacked cards) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Top Stacked Card: 4 Contexts */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT }}
                className="surface-card p-6 flex-1 space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                    Empat konteks komunikasi
                  </h3>
                  <p className="text-sm text-[#5E554A] dark:text-[#AAA398]">
                    Pilihan konteks mengatur diksi dan kesopanan sesuai penerima pesan
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: GraduationCap, title: "Academic", desc: "Dosen, tugas, tesis" },
                    { icon: Briefcase, title: "Career", desc: "LinkedIn, lamaran" },
                    { icon: Users, title: "Organization", desc: "Panitia, rapat, surat" },
                    { icon: MessageSquare, title: "General", desc: "Komunikasi umum" },
                  ].map((ctx) => (
                    <div
                      key={ctx.title}
                      className="p-3 rounded-[10px] bg-[#EFE9DF]/60 dark:bg-[#262421] space-y-1"
                    >
                      <div className="flex items-center gap-2 text-xs font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                        <ctx.icon size={16} strokeWidth={1.5} className="text-[#5E554A] dark:text-[#AAA398]" />
                        <span>{ctx.title}</span>
                      </div>
                      <p className="text-xs text-[#7B7266] dark:text-[#8A847A]">
                        {ctx.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Bottom Stacked Card: 3 Tiers */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
                className="surface-card p-6 flex-1 space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                    Tiga alternatif dalam satu proses
                  </h3>
                  <p className="text-sm text-[#5E554A] dark:text-[#AAA398]">
                    Bandingkan variasi gaya bahasa tanpa memaksakan satu hasil
                  </p>
                </div>

                <div className="divide-y divide-[#1F1B16]/[0.08] dark:divide-[#EFE9DE]/[0.08] border border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] rounded-[10px]">
                  <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono tabular text-[#7B7266] dark:text-[#8A847A]">01</span>
                      <span className="font-medium text-[#1F1B16] dark:text-[#EFE9DE]">Natural</span>
                    </div>
                    <span className="text-[#7B7266] dark:text-[#8A847A]">Rapi namun tetap luwes</span>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5 text-xs bg-[#EFE9DF]/50 dark:bg-[#262421]">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono tabular text-[#C2410C] dark:text-[#FB923C]">02</span>
                      <span className="font-medium text-[#C2410C] dark:text-[#FB923C]">Professional</span>
                    </div>
                    <span className="text-[#5E554A] dark:text-[#AAA398]">Standar komunikasi kerja</span>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono tabular text-[#7B7266] dark:text-[#8A847A]">03</span>
                      <span className="font-medium text-[#1F1B16] dark:text-[#EFE9DE]">Extra Corporate</span>
                    </div>
                    <span className="text-[#7B7266] dark:text-[#8A847A]">Resmi dan institusional</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. PRINCIPLES & PRIVACY — Asymmetrical 60% / 40% Layout */}
      {/* ======================================================== */}
      <section className="py-20 px-4 sm:px-6 border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
              Prinsip dan privasi
            </p>
            <WordReveal
              text="Menjaga Makna Asli dan Privasi Teks"
              className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]"
              highlightWords={["Makna", "Privasi"]}
            />
            <p className="text-sm sm:text-base text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
              Setiap transformasi mengikuti batasan ketat agar fakta tidak berubah dan teks tidak tersimpan sebagai riwayat.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* 60% Left: Factual Integrity */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="lg:col-span-7 surface-card p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#5E554A] dark:text-[#AAA398]">
                  <ShieldCheck size={18} strokeWidth={1.5} className="text-[#C2410C]" />
                  <span>Integritas faktual</span>
                </div>

                <h3 className="font-display text-2xl font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                  Tanpa mengarang pencapaian atau fakta baru
                </h3>

                <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                  Alat penulisan umum sering melebih-lebihkan klaim saat mencoba terdengar profesional. Linkuage menjaga isi pesanmu tetap jujur sesuai input:
                </p>

                <ul className="space-y-3 pt-2">
                  {[
                    "Angka, tanggal, nama orang, dan jabatan dipertahankan persis seperti input",
                    "Tidak menambahkan pengalaman, gelar, atau pencapaian yang tidak kamu tulis",
                    "Tingkat kepastian pesan permohonan atau penolakan tetap dijaga",
                  ].map((rule) => (
                    <li key={rule} className="flex items-start gap-3 text-sm text-[#1F1B16] dark:text-[#EFE9DE]">
                      <Check size={16} strokeWidth={1.5} className="text-[#16A34A] dark:text-[#4CC38A] shrink-0 mt-0.5" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] text-xs text-[#7B7266] dark:text-[#8A847A]">
                Prinsip penulisan: Professional, not pretentious
              </div>
            </motion.div>

            {/* 40% Right: Stacked Privacy & No Login */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.05, ease: EASE_OUT }}
                className="surface-card p-6 flex-1 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#5E554A] dark:text-[#AAA398]">
                    <DatabaseZap size={16} strokeWidth={1.5} />
                    <span>Zero-storage</span>
                  </div>
                  <h4 className="font-display text-lg font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                    Tidak menyimpan riwayat teks
                  </h4>
                  <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                    Input dan hasil transformasi tidak masuk ke database aplikasi. Teks hanya dikirim sementara ke penyedia AI untuk diproses.
                  </p>
                </div>
                <Link
                  href="/privacy"
                  className="text-xs font-medium text-[#C2410C] dark:text-[#FB923C] hover:underline w-fit"
                >
                  Baca kebijakan privasi
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
                className="surface-card p-6 flex-1 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#5E554A] dark:text-[#AAA398]">
                    <Zap size={16} strokeWidth={1.5} />
                    <span>Akses instan</span>
                  </div>
                  <h4 className="font-display text-lg font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                    Langsung pakai tanpa akun
                  </h4>
                  <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                    Tidak ada pendaftaran, kata sandi, atau verifikasi email. Buka halaman translator dan rapikan pesanmu saat dibutuhkan.
                  </p>
                </div>
                <Link
                  href="/translator"
                  className="text-xs font-medium text-[#C2410C] dark:text-[#FB923C] hover:underline w-fit"
                >
                  Buka workspace
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. HOW IT WORKS — Asymmetric Editorial Ledger (No 3 Equal Cards) */}
      {/* ======================================================== */}
      <section
        id="how-it-works"
        className="py-20 px-4 sm:px-6 border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Intro (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
                Cara kerja
              </p>
              <WordReveal
                text="Tiga Langkah Mengubah Gaya Bahasa"
                className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]"
                highlightWords={["Tiga"]}
              />
              <p className="text-sm sm:text-base text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                Dirancang agar cepat digunakan ketika kamu perlu mengirim pesan penting dalam waktu singkat.
              </p>
              <div className="pt-2">
                <Link href="/translator" className="btn-primary gap-2">
                  <span>Mulai Sekarang</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            {/* Right Step Ledger (7 cols) */}
            <div className="lg:col-span-7 surface-card divide-y divide-[#1F1B16]/[0.08] dark:divide-[#EFE9DE]/[0.08]">
              {[
                {
                  step: "01",
                  title: "Masukkan teks santai atau campuran",
                  desc: "Tulis atau tempel draf pesan dari WhatsApp, catatan singkat, atau kalimat campuran Indonesia dan Inggris hingga 1.000 karakter.",
                },
                {
                  step: "02",
                  title: "Tentukan bahasa, konteks, dan mode",
                  desc: "Pilih konteks Academic, Career, Organization, atau General beserta mode LinkedIn, Corporate, atau Formal.",
                },
                {
                  step: "03",
                  title: "Pilih dan salin dari tiga alternatif",
                  desc: "Satu permintaan langsung menghasilkan versi Natural, Professional, dan Extra Corporate yang siap disalin.",
                },
              ].map((item) => (
                <div key={item.step} className="p-6 flex items-start gap-5">
                  <span className="font-mono tabular text-sm font-medium text-[#C2410C] dark:text-[#FB923C] pt-0.5 shrink-0">
                    {item.step}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. FAQ ACCORDION */}
      {/* ======================================================== */}
      <section
        id="faq"
        className="py-20 px-4 sm:px-6 border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08]"
      >
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
              Pertanyaan umum
            </p>
            <WordReveal
              text="Hal yang Sering Ditanyakan"
              className="font-display text-3xl font-medium tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]"
              highlightWords={["Ditanyakan"]}
            />
          </div>

          <div className="surface-card divide-y divide-[#1F1B16]/[0.08] dark:divide-[#EFE9DE]/[0.08]">
            {FAQS.map((faq, i) => (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-[#EFE9DF]/40 dark:hover:bg-[#262421]/60 transition-colors duration-150"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-medium text-sm sm:text-base text-[#1F1B16] dark:text-[#EFE9DE] pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.5}
                    className={`text-[#7B7266] dark:text-[#8A847A] transition-transform duration-150 shrink-0 ${
                      openFaq === i ? "rotate-180 text-[#C2410C]" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. VOLUNTARY QRIS SUPPORT STRIP */}
      {/* ======================================================== */}
      <section className="py-16 px-4 sm:px-6 border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08]">
        <div className="max-w-6xl mx-auto">
          <div className="surface-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
                <Heart size={16} strokeWidth={1.5} />
                <span>Dukungan operasional</span>
              </div>
              <h2 className="font-display text-2xl font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                Bantu Linkuage tetap gratis untuk semua
              </h2>
              <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
                Jika alat ini bermanfaat, kamu dapat berdonasi secara sukarela via QRIS untuk mendukung biaya server dan AI. Tidak ada fitur yang dikunci bila memilih melewati.
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => setShowDonation(true)}
                className="btn-primary gap-2"
              >
                <Heart size={16} strokeWidth={1.5} />
                <span>Dukung via QRIS</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer onDonate={() => setShowDonation(true)} />
      <RadialSidebar onDonate={() => setShowDonation(true)} />
      <DonationModal isOpen={showDonation} onClose={() => setShowDonation(false)} />
    </div>
  );
}
