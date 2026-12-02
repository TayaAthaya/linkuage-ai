"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Copy,
  Check,
  Trash2,
  RotateCcw,
  AlertCircle,
  Heart,
  Sun,
  Moon,
  ArrowLeft,
} from "lucide-react";
import DonationModal from "@/components/DonationModal";
import RadialSidebar from "@/components/RadialSidebar";
import { useTheme } from "@/components/ThemeProvider";

type Language = "auto" | "id" | "en";
type Context = "general" | "academic" | "organization" | "career";
type Mode = "linkedin" | "corporate" | "formal";
type Tone = "natural" | "professional" | "extraCorporate";

interface TransformResult {
  natural: string;
  professional: string;
  extraCorporate: string;
}

const MAX_CHARS = 1000;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const CONTEXT_OPTIONS: { value: Context; label: string; desc: string }[] = [
  { value: "general", label: "General", desc: "Komunikasi umum" },
  { value: "academic", label: "Academic", desc: "Dosen, tugas, laporan" },
  { value: "organization", label: "Organization", desc: "Kepanitiaan dan rapat" },
  { value: "career", label: "Career", desc: "LinkedIn dan lamaran" },
];

const MODE_OPTIONS: { value: Mode; label: string }[] = [
  { value: "linkedin", label: "LinkedIn" },
  { value: "corporate", label: "Corporate" },
  { value: "formal", label: "Formal" },
];

const SAMPLE_TEXTS = [
  "Aku izin nggak bisa ikut rapat hari ini soalnya ada kelas yang bentrok. Nanti aku update hasilnya ya kalau udah ada.",
  "Pak mau nanya tugas kemarin deadline-nya kapan ya? Kelompok saya ada masalah teknis.",
  "Gue seneng banget akhirnya bisa keterima magang di sini. Makasih banyak buat semuanya.",
];

export default function TranslatorPage() {
  const { theme, toggle } = useTheme();
  const [inputText, setInputText] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState<Language>("auto");
  const [targetLanguage, setTargetLanguage] = useState<"id" | "en">("id");
  const [context, setContext] = useState<Context>("career");
  const [mode, setMode] = useState<Mode>("corporate");
  const [results, setResults] = useState<TransformResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedTone, setCopiedTone] = useState<Tone | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [showDonation, setShowDonation] = useState(false);
  const [transformCount, setTransformCount] = useState(0);

  const handleTransform = useCallback(async () => {
    if (!inputText.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: inputText,
          sourceLanguage,
          targetLanguage,
          context,
          mode,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        const messages: Record<string, string> = {
          INVALID_INPUT: "Input tidak valid. Periksa kembali teks kamu.",
          INPUT_TOO_LONG: `Teks terlalu panjang. Maksimal ${MAX_CHARS} karakter.`,
          DAILY_LIMIT_REACHED: "Batas kuota harian habis. Silakan coba kembali besok.",
          RATE_LIMITED: "Terlalu banyak permintaan berturut-turut. Tunggu sebentar.",
          AI_ERROR: "Layanan AI sedang sibuk. Silakan coba lagi.",
        };
        setError(messages[data.code] || data.error || "Gagal memproses. Coba lagi.");
        return;
      }

      setResults(data.results);
      if (data.usage) setRemaining(data.usage.remaining);

      const nextCount = transformCount + 1;
      setTransformCount(nextCount);
      if (nextCount === 1) {
        setTimeout(() => setShowDonation(true), 1600);
      }
    } catch {
      setError("Koneksi gagal. Periksa koneksi internetmu dan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  }, [inputText, sourceLanguage, targetLanguage, context, mode, isLoading, transformCount]);

  const handleCopy = async (tone: Tone) => {
    if (!results) return;
    await navigator.clipboard.writeText(results[tone]);
    setCopiedTone(tone);
    setTimeout(() => setCopiedTone(null), 1800);
  };

  const handleClear = () => {
    setInputText("");
    setResults(null);
    setError(null);
  };

  const charCount = inputText.length;
  const isOverLimit = charCount > MAX_CHARS;
  const canTransform = inputText.trim().length > 0 && !isOverLimit && !isLoading;

  return (
    <div className="min-h-screen bg-[#F7F4EE] dark:bg-[#161513] text-[#1F1B16] dark:text-[#EFE9DE]">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#F7F4EE]/92 dark:bg-[#161513]/92 backdrop-blur-md border-b border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-9 h-9 rounded-[8px] flex items-center justify-center hover:bg-[#EFE9DF] dark:hover:bg-[#262421] text-[#5E554A] dark:text-[#AAA398] transition-colors"
              aria-label="Kembali ke beranda"
            >
              <ArrowLeft size={18} strokeWidth={1.5} />
            </Link>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-[8px] bg-[#C2410C] flex items-center justify-center text-white font-display font-semibold text-sm">
                L
              </span>
              <span className="font-display font-semibold text-lg tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]">
                Linkuage
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {remaining !== null && (
              <span className="hidden sm:inline-flex items-center font-mono tabular text-xs text-[#5E554A] dark:text-[#AAA398] px-3 py-1 rounded-[8px] bg-[#EFE9DF] dark:bg-[#262421]">
                {remaining} sisa kuota
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowDonation(true)}
              className="btn-ghost h-9 px-3 text-xs sm:text-sm gap-1.5"
            >
              <Heart size={16} strokeWidth={1.5} className="text-[#C2410C]" />
              <span className="hidden sm:inline">Dukung Linkuage</span>
            </button>
            <button
              type="button"
              onClick={toggle}
              className="w-9 h-9 rounded-[8px] flex items-center justify-center hover:bg-[#EFE9DF] dark:hover:bg-[#262421] text-[#5E554A] dark:text-[#AAA398] transition-colors"
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            >
              {theme === "dark" ? (
                <Sun size={18} strokeWidth={1.5} />
              ) : (
                <Moon size={18} strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-24 space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]">
            Transformasi Teks
          </h1>
          <p className="text-sm text-[#5E554A] dark:text-[#AAA398]">
            Ubah teks informal menjadi tiga alternatif profesional sesuai konteks
          </p>
        </div>

        {/* Configuration Bar */}
        <div className="surface-card p-5">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="source-lang" className="block text-xs font-medium text-[#5E554A] dark:text-[#AAA398] mb-1.5">
                Bahasa input
              </label>
              <select
                id="source-lang"
                value={sourceLanguage}
                onChange={(e) => setSourceLanguage(e.target.value as Language)}
                className="input-field py-2.5 text-sm cursor-pointer"
              >
                <option value="auto">Auto Detect</option>
                <option value="id">Bahasa Indonesia</option>
                <option value="en">English</option>
              </select>
            </div>

            <div>
              <label htmlFor="target-lang" className="block text-xs font-medium text-[#5E554A] dark:text-[#AAA398] mb-1.5">
                Bahasa output
              </label>
              <select
                id="target-lang"
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value as "id" | "en")}
                className="input-field py-2.5 text-sm cursor-pointer"
              >
                <option value="id">Bahasa Indonesia</option>
                <option value="en">English</option>
              </select>
            </div>

            <div>
              <label htmlFor="context-select" className="block text-xs font-medium text-[#5E554A] dark:text-[#AAA398] mb-1.5">
                Konteks komunikasi
              </label>
              <select
                id="context-select"
                value={context}
                onChange={(e) => setContext(e.target.value as Context)}
                className="input-field py-2.5 text-sm cursor-pointer"
              >
                {CONTEXT_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label} — {c.desc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="mode-select" className="block text-xs font-medium text-[#5E554A] dark:text-[#AAA398] mb-1.5">
                Mode penulisan
              </label>
              <select
                id="mode-select"
                value={mode}
                onChange={(e) => setMode(e.target.value as Mode)}
                className="input-field py-2.5 text-sm cursor-pointer"
              >
                {MODE_OPTIONS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Workspace Split Layout */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Input Card (5 cols) */}
          <div className="lg:col-span-5 surface-card p-5 sm:p-6 flex flex-col justify-between min-h-[448px] space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label htmlFor="input-text" className="text-sm font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                  Teks asli
                </label>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono tabular text-xs ${
                      isOverLimit ? "text-[#DC2626] dark:text-[#E5484D] font-medium" : "text-[#7B7266] dark:text-[#8A847A]"
                    }`}
                  >
                    {charCount} / {MAX_CHARS}
                  </span>
                  {inputText && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="w-7 h-7 rounded-[6px] flex items-center justify-center text-[#7B7266] hover:text-[#DC2626] hover:bg-[#EFE9DF] dark:hover:bg-[#262421] transition-colors"
                      aria-label="Hapus teks input"
                    >
                      <Trash2 size={15} strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              </div>

              <textarea
                id="input-text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Tulis atau tempel draf pesanmu di sini"
                className="input-field min-h-[224px] leading-relaxed resize-none"
                maxLength={MAX_CHARS + 50}
              />

              <div className="space-y-2">
                <span className="text-xs font-medium text-[#7B7266] dark:text-[#8A847A] block">
                  Contoh cepat
                </span>
                <div className="space-y-1.5">
                  {SAMPLE_TEXTS.map((sample, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setInputText(sample)}
                      className="w-full text-left text-xs text-[#5E554A] dark:text-[#AAA398] hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] truncate bg-[#EFE9DF]/50 dark:bg-[#262421] hover:bg-[#EFE9DF] dark:hover:bg-[#302D29] px-3 py-2 rounded-[8px] transition-colors"
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08]">
              <button
                type="button"
                onClick={handleTransform}
                disabled={!canTransform}
                className="btn-primary w-full gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Memproses</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} strokeWidth={1.5} />
                    <span>Transformasi Teks</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Output Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {error && (
              <div className="surface-card p-4 border-[#DC2626]/30 bg-[#DC2626]/5 dark:bg-[#E5484D]/10">
                <p className="text-sm text-[#DC2626] dark:text-[#E5484D] flex items-start gap-2.5">
                  <AlertCircle size={18} strokeWidth={1.5} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </p>
              </div>
            )}

            {!results && !error && !isLoading && (
              <div className="surface-card p-10 text-center min-h-[448px] flex flex-col items-center justify-center space-y-3">
                <div className="w-11 h-11 rounded-[10px] bg-[#EFE9DF] dark:bg-[#262421] text-[#5E554A] dark:text-[#AAA398] flex items-center justify-center">
                  <Sparkles size={18} strokeWidth={1.5} />
                </div>
                <h2 className="font-display text-lg font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                  Hasil transformasi tampil di sini
                </h2>
                <p className="text-sm text-[#5E554A] dark:text-[#AAA398] max-w-sm leading-relaxed">
                  Masukkan draf di sebelah kiri lalu tekan Transformasi Teks untuk melihat versi Natural, Professional, dan Extra Corporate
                </p>
              </div>
            )}

            {isLoading && (
              <div className="surface-card p-10 text-center min-h-[448px] flex flex-col items-center justify-center space-y-3">
                <div className="w-7 h-7 border-2 border-[#EFE9DF] border-t-[#C2410C] rounded-full animate-spin" />
                <p className="text-sm font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                  Menyusun tiga alternatif gaya
                </p>
                <p className="text-xs text-[#7B7266] dark:text-[#8A847A]">
                  Menyesuaikan konteks {context} dalam mode {mode}
                </p>
              </div>
            )}

            {results && !isLoading && (
              <div className="space-y-4">
                {(
                  [
                    {
                      key: "natural" as const,
                      num: "01",
                      title: "Natural",
                      note: "Rapi namun luwes",
                      featured: false,
                    },
                    {
                      key: "professional" as const,
                      num: "02",
                      title: "Professional",
                      note: "Standar komunikasi kerja",
                      featured: true,
                    },
                    {
                      key: "extraCorporate" as const,
                      num: "03",
                      title: "Extra Corporate",
                      note: "Formal institusional",
                      featured: false,
                    },
                  ] as const
                ).map((item, idx) => (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.05, ease: EASE_OUT }}
                    className={`surface-card p-5 space-y-3 ${
                      item.featured ? "border-[#C2410C]/40 dark:border-[#EA580C]/40" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5 text-xs">
                        <span
                          className={`font-mono tabular ${
                            item.featured ? "text-[#C2410C] dark:text-[#FB923C]" : "text-[#7B7266] dark:text-[#8A847A]"
                          }`}
                        >
                          {item.num}
                        </span>
                        <span
                          className={`font-medium ${
                            item.featured ? "text-[#C2410C] dark:text-[#FB923C]" : "text-[#1F1B16] dark:text-[#EFE9DE]"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="text-[#7B7266] dark:text-[#8A847A]">
                          {item.note}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.key)}
                        className="btn-ghost h-8 px-2.5 text-xs gap-1.5"
                      >
                        {copiedTone === item.key ? (
                          <>
                            <Check size={14} strokeWidth={1.5} className="text-[#16A34A] dark:text-[#4CC38A]" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} strokeWidth={1.5} />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#1F1B16] dark:text-[#EFE9DE] leading-relaxed">
                      {results[item.key]}
                    </p>
                  </motion.div>
                ))}

                <button
                  type="button"
                  onClick={handleTransform}
                  disabled={isLoading}
                  className="btn-secondary w-full gap-2"
                >
                  <RotateCcw size={16} strokeWidth={1.5} />
                  <span>Regenerasi Alternatif Baru</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <RadialSidebar onDonate={() => setShowDonation(true)} />
      <DonationModal isOpen={showDonation} onClose={() => setShowDonation(false)} />
    </div>
  );
}
