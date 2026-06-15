import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import {
  REGIONS,
  SEED_BOTTLES,
  type RegionId,
  getRegion,
} from "@/lib/regions";

const MODEL = "google/gemini-3-flash-preview";

const ReleaseInput = z.object({
  message: z.string().trim().min(1).max(600),
});

const AnalysisSchema = z.object({
  safetyVerdict: z.enum(["safe", "soften"]),
  safetyReason: z.string(),
  rewriteSuggestion: z.string(),
  region: z.enum([
    "calm-lagoon",
    "emerald-bay",
    "twilight-sea",
    "deep-ocean",
    "golden-current",
    "healing-cove",
  ]),
  emotions: z.array(z.string()),
  summary: z.string(),
});

export type BottleAnalysis = z.infer<typeof AnalysisSchema>;

export interface ReleaseResult {
  analysis: BottleAnalysis;
  receivedBottle: {
    message: string;
    region: RegionId;
  } | null;
}

function regionList() {
  return REGIONS.map(
    (r) => `- ${r.id} (${r.name}): ${r.tone}`,
  ).join("\n");
}

export const releaseBottle = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ReleaseInput.parse(input))
  .handler(async ({ data }): Promise<ReleaseResult> => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");

    const gateway = createLovableAiGatewayProvider(key);

    const system = `You are Lumitide's Ocean Guardian — a compassionate AI that
analyzes anonymous emotional messages people send as glass bottles into a
bioluminescent sea.

Do two things for the message below:

1. SAFETY (Ocean Guardian): Decide if the message should set sail as-is ("safe")
   or be softened first ("soften"). Soften ONLY for: bullying, harassment, hate
   speech, threats, toxic language toward another person, sexually explicit
   content, or clear self-harm ideation. Vulnerable feelings, sadness,
   loneliness, anger at situations, venting, and dark thoughts are SAFE — those
   are exactly what this ocean is for.

   If "soften", write a gentle one-sentence reason (no clinical tone) AND
   provide a rewriteSuggestion that preserves the original feeling but removes
   the harm. If "safe", set rewriteSuggestion to an empty string and
   safetyReason to a one-sentence affirmation like "Your bottle is ready to
   sail."

2. EMOTION CLASSIFICATION: Assign the message to ONE region whose tone best
   matches, and list 1–3 short emotion words. Also write a one-line poetic
   summary (max ~14 words) of the bottle's feeling.

Regions:
${regionList()}

Be warm, brief, never clinical. Never name diagnoses.`;

    const { text } = await generateText({
      model: gateway(MODEL),
      system,
      prompt: `Message:\n"""${data.message}"""\n\nRespond ONLY with a JSON object matching this TypeScript type (no markdown, no code fences):\n{ "safetyVerdict": "safe" | "soften", "safetyReason": string, "rewriteSuggestion": string, "region": "calm-lagoon" | "emerald-bay" | "twilight-sea" | "deep-ocean" | "golden-current" | "healing-cove", "emotions": string[], "summary": string }`,
    });

    // Strip code fences if the model added them, then parse + validate.
    const cleaned = text
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    let parsed: unknown;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      const m = cleaned.match(/\{[\s\S]*\}/);
      if (!m) throw new Error("AI returned non-JSON response");
      parsed = JSON.parse(m[0]);
    }
    const analysis = AnalysisSchema.parse(parsed);

    // Pick a received bottle from a *different* tone family when possible to
    // encourage supportive matching (heavy → healing, hopeful → grateful, etc.).
    const matchMap: Record<RegionId, RegionId> = {
      "deep-ocean": "healing-cove",
      "twilight-sea": "calm-lagoon",
      "calm-lagoon": "emerald-bay",
      "emerald-bay": "golden-current",
      "golden-current": "healing-cove",
      "healing-cove": "emerald-bay",
    };
    const receivedRegion = matchMap[analysis.region] ?? "healing-cove";

    let receivedBottle: ReleaseResult["receivedBottle"] = null;
    if (analysis.safetyVerdict === "safe") {
      const pool = SEED_BOTTLES[receivedRegion];
      const message = pool[Math.floor(Math.random() * pool.length)];
      receivedBottle = { message, region: receivedRegion };
    }

    // Make sure region resolves cleanly client-side too.
    void getRegion(analysis.region);

    return { analysis, receivedBottle };
  });
