import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getRemainingQuota, decrementQuota } from "@/lib/rateLimit";
import { buildPrompt } from "@/lib/prompt";

const RequestSchema = z.object({
  text: z.string().min(1, "INVALID_INPUT").max(1000, "INPUT_TOO_LONG"),
  sourceLanguage: z.enum(["auto", "id", "en"]),
  targetLanguage: z.enum(["id", "en"]),
  context: z.enum(["general", "academic", "organization", "career"]),
  mode: z.enum(["linkedin", "corporate", "formal"]),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = RequestSchema.safeParse(body);

    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      return NextResponse.json(
        { success: false, error: issue.message, code: issue.message },
        { status: 400 }
      );
    }

    const { text, sourceLanguage, targetLanguage, context, mode } = parsed.data;

    // Check rate limit
    const quota = await getRemainingQuota(req);
    if (quota.remaining <= 0) {
      return NextResponse.json(
        { success: false, error: "Kuota harian habis. Coba lagi besok.", code: "DAILY_LIMIT_REACHED" },
        { status: 429 }
      );
    }

    // Build prompt
    const prompt = buildPrompt({ text, sourceLanguage, targetLanguage, context, mode });

    // Call Gemini API
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "Konfigurasi server bermasalah.", code: "SERVER_ERROR" },
        { status: 500 }
      );
    }

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
            responseMimeType: "application/json",
          },
        }),
        signal: AbortSignal.timeout(30000),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini API error:", errText);
      return NextResponse.json(
        { success: false, error: "Layanan AI sedang bermasalah. Coba lagi.", code: "AI_ERROR" },
        { status: 502 }
      );
    }

    const geminiData = await geminiRes.json();
    const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      return NextResponse.json(
        { success: false, error: "Respons AI tidak valid. Coba lagi.", code: "AI_ERROR" },
        { status: 502 }
      );
    }

    // Parse JSON response
    let results: { natural: string; professional: string; extraCorporate: string };
    try {
      results = JSON.parse(rawText);
      if (!results.natural || !results.professional || !results.extraCorporate) {
        throw new Error("Missing fields");
      }
    } catch {
      // Try to extract JSON from markdown code blocks
      const jsonMatch = rawText.match(/```(?:json)?\n?({[\s\S]*?})\n?```/);
      if (jsonMatch) {
        results = JSON.parse(jsonMatch[1]);
      } else {
        return NextResponse.json(
          { success: false, error: "Format respons AI tidak valid. Coba lagi.", code: "PARSE_ERROR" },
          { status: 502 }
        );
      }
    }

    // Decrement quota after successful request
    const newQuota = await decrementQuota(req);

    return NextResponse.json({
      success: true,
      results,
      usage: { remaining: newQuota.remaining, resetAt: newQuota.resetAt },
    });
  } catch (err) {
    console.error("Transform error:", err);
    if (err instanceof Error && err.name === "TimeoutError") {
      return NextResponse.json(
        { success: false, error: "Waktu tunggu habis. Coba lagi.", code: "TIMEOUT" },
        { status: 504 }
      );
    }
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server.", code: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
