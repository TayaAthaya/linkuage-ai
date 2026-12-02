import Link from "next/link";
import { Heart } from "lucide-react";

interface FooterProps {
  onDonate?: () => void;
}

export default function Footer({ onDonate }: FooterProps) {
  return (
    <footer className="border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] bg-[#F7F4EE] dark:bg-[#161513] py-12 px-4 sm:px-6 transition-colors duration-150">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          <div className="col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-[8px] bg-[#C2410C] flex items-center justify-center text-white font-display font-semibold text-sm">
                L
              </span>
              <span className="font-display font-semibold text-lg tracking-[-0.02em] text-[#1F1B16] dark:text-[#EFE9DE]">
                Linkuage
              </span>
            </Link>
            <p className="text-sm text-[#5E554A] dark:text-[#AAA398] leading-relaxed max-w-sm">
              Speak casually. Sound professionally. Bantu ubah draf informal menjadi komunikasi yang rapi dan tepat konteks.
            </p>
            <p className="text-xs text-[#7B7266] dark:text-[#8A847A]">
              Kebijakan Zero-Storage: teks input dan hasil transformasi tidak disimpan di server.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-sm text-[#1F1B16] dark:text-[#EFE9DE] mb-3">
              Produk
            </h4>
            <div className="space-y-2.5">
              <Link
                href="/translator"
                className="block text-sm text-[#5E554A] dark:text-[#AAA398] hover:text-[#C2410C] transition-colors"
              >
                Workspace Translator
              </Link>
              <Link
                href="/#how-it-works"
                className="block text-sm text-[#5E554A] dark:text-[#AAA398] hover:text-[#C2410C] transition-colors"
              >
                Cara Kerja
              </Link>
              <Link
                href="/#faq"
                className="block text-sm text-[#5E554A] dark:text-[#AAA398] hover:text-[#C2410C] transition-colors"
              >
                Pertanyaan Umum
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm text-[#1F1B16] dark:text-[#EFE9DE] mb-3">
              Informasi
            </h4>
            <div className="space-y-2.5">
              <Link
                href="/about"
                className="block text-sm text-[#5E554A] dark:text-[#AAA398] hover:text-[#C2410C] transition-colors"
              >
                Tentang Linkuage
              </Link>
              <Link
                href="/privacy"
                className="block text-sm text-[#5E554A] dark:text-[#AAA398] hover:text-[#C2410C] transition-colors"
              >
                Kebijakan Privasi
              </Link>
              <Link
                href="/terms"
                className="block text-sm text-[#5E554A] dark:text-[#AAA398] hover:text-[#C2410C] transition-colors"
              >
                Ketentuan Penggunaan
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm text-[#1F1B16] dark:text-[#EFE9DE] mb-3">
              Dukungan
            </h4>
            <div className="space-y-2.5">
              {onDonate && (
                <button
                  type="button"
                  onClick={onDonate}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#C2410C] hover:text-[#9A3412] transition-colors"
                >
                  <Heart size={16} strokeWidth={1.5} />
                  <span>Donasi QRIS</span>
                </button>
              )}
              <Link
                href="/support"
                className="block text-sm text-[#5E554A] dark:text-[#AAA398] hover:text-[#C2410C] transition-colors"
              >
                Halaman Dukungan
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1F1B16]/[0.08] dark:border-[#EFE9DE]/[0.08] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7B7266] dark:text-[#8A847A]">
          <p>© 2026 Linkuage. Bahasa rapi tanpa mengarang fakta.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] transition-colors">
              Privasi
            </Link>
            <Link href="/terms" className="hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] transition-colors">
              Ketentuan
            </Link>
            <Link href="/support" className="hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] transition-colors">
              QRIS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
