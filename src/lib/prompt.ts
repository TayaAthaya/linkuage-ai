interface PromptParams {
  text: string;
  sourceLanguage: string;
  targetLanguage: string;
  context: string;
  mode: string;
}

const CONTEXT_DESCRIPTIONS: Record<string, string> = {
  general: "komunikasi umum sehari-hari",
  academic: "konteks akademik (email dosen, laporan, presentasi kampus)",
  organization: "konteks organisasi (koordinasi kepanitiaan, rapat, laporan kegiatan)",
  career: "konteks karier dan profesional (LinkedIn, email lamaran, komunikasi recruiter)",
};

const MODE_DESCRIPTIONS: Record<string, string> = {
  linkedin: "platform LinkedIn (profesional tapi tetap personal dan engaging)",
  corporate: "lingkungan korporat (formal tapi approachable)",
  formal: "komunikasi formal (surat resmi, laporan, dokumen institusi)",
};

const LANG_LABELS: Record<string, string> = {
  auto: "bahasa yang sama dengan input (auto-detect)",
  id: "Bahasa Indonesia",
  en: "English",
};

export function buildPrompt({ text, sourceLanguage, targetLanguage, context, mode }: PromptParams): string {
  return `Kamu adalah asisten AI untuk transformasi gaya bahasa (language style transfer). 
Tugasmu adalah mengubah gaya bahasa teks input menjadi lebih profesional sesuai konteks, TANPA mengubah makna, fakta, angka, nama, atau informasi apapun dari teks asli.

ATURAN WAJIB:
1. JANGAN tambahkan fakta, angka, nama, pengalaman, atau pencapaian yang tidak ada di input
2. JANGAN ubah tingkat kepastian atau komitmen yang dinyatakan di input
3. Pertahankan semua informasi faktual dari input
4. Output dalam ${LANG_LABELS[targetLanguage] || "bahasa yang sama dengan input"}
5. Berikan TIGA alternatif yang benar-benar berbeda tingkat gayanya

KONTEKS: ${CONTEXT_DESCRIPTIONS[context] || context}
MODE: ${MODE_DESCRIPTIONS[mode] || mode}
${sourceLanguage !== "auto" ? `BAHASA INPUT: ${LANG_LABELS[sourceLanguage]}` : ""}

Teks yang akan ditransformasi:
"${text}"

Berikan output dalam format JSON berikut (hanya JSON, tanpa teks lain):
{
  "natural": "[versi Natural: sedikit lebih rapi dari input tapi masih terasa natural dan hangat]",
  "professional": "[versi Professional: bahasa yang jelas, lugas, dan profesional]",
  "extraCorporate": "[versi Extra Corporate: bahasa formal tinggi, cocok untuk dokumen resmi atau komunikasi institusional]"
}`;
}
