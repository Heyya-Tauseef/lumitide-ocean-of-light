import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { OceanScene } from "@/components/ocean-scene";
import { releaseBottle, type BottleAnalysis } from "@/lib/lumitide.functions";
import { getRegion, REGIONS, type RegionId } from "@/lib/regions";
import bottleImg from "@/assets/bottle-pastel.png";

export const Route = createFileRoute("/tide")({
  head: () => ({
    meta: [
      { title: "The Tide — Lumitide" },
      {
        name: "description",
        content:
          "Release a bottle into the bioluminescent sea. Receive one back, gently matched by AI.",
      },
    ],
  }),
  component: TidePage,
});

type Phase = "compose" | "sailing" | "arriving" | "received";

const PROMPTS = [
  "Warm tea on rainy days.",
  "Someone checking in on me.",
  "Watching clouds drift by.",
  "I'm tired but I'm still here.",
];

function TidePage() {
  const release = useServerFn(releaseBottle);
  const [message, setMessage] = useState("");
  const [phase, setPhase] = useState<Phase>("compose");
  const [analysis, setAnalysis] = useState<BottleAnalysis | null>(null);
  const [received, setReceived] = useState<{
    message: string;
    region: RegionId;
  } | null>(null);
  const [guardianOpen, setGuardianOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: (text: string) => release({ data: { message: text } }),
    onSuccess: (result) => {
      setAnalysis(result.analysis);
      if (result.analysis.safetyVerdict === "soften") {
        setGuardianOpen(true);
        setPhase("compose");
        return;
      }
      // Wave carries bottle away…
      setPhase("sailing");
      window.setTimeout(() => {
        // …new wave brings a bottle to shore
        setPhase("arriving");
      }, 2400);
      window.setTimeout(() => {
        setReceived(result.receivedBottle);
        setPhase("received");
      }, 4800);
    },
  });

  function handleRelease() {
    if (!message.trim() || mutation.isPending) return;
    setReceived(null);
    setAnalysis(null);
    mutation.mutate(message.trim());
  }

  function acceptRewrite() {
    if (analysis?.rewriteSuggestion) setMessage(analysis.rewriteSuggestion);
    setGuardianOpen(false);
  }

  function reset() {
    setMessage("");
    setAnalysis(null);
    setReceived(null);
    setPhase("compose");
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <OceanScene intensity={1} />

      <header className="fixed top-0 z-40 flex w-full items-center justify-between px-6 py-5 md:px-10">
        <Link to="/" className="flex items-center gap-2">
          <span
            className="inline-block h-3 w-3 rounded-full bg-seafoam"
            style={{ boxShadow: "0 0 14px rgba(167,215,197,0.7)" }}
          />
          <span className="font-display text-2xl italic tracking-tight">
            Lumitide
          </span>
        </Link>
        <span className="glass hidden rounded-full px-4 py-1.5 font-mono text-[10px] tracking-[0.25em] text-seafoam uppercase md:inline-flex">
          <span className="mr-2 h-1.5 w-1.5 self-center rounded-full bg-seafoam shadow-[0_0_8px_rgba(167,215,197,0.8)]" />
          The Tide is Open
        </span>
      </header>

      <main className="relative z-20 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center gap-10 px-5 pt-24 pb-28 md:pb-12">
        {phase === "compose" && (
          <ComposeCard
            message={message}
            setMessage={setMessage}
            onRelease={handleRelease}
            pending={mutation.isPending}
          />
        )}
        {phase === "sailing" && <SailingScene message={message} />}
        {phase === "arriving" && <ArrivingScene />}
        {phase === "received" && received && analysis && (
          <ReceivedScene
            sentRegion={analysis.region}
            sentEmotions={analysis.emotions}
            sentSummary={analysis.summary}
            received={received}
            onAgain={reset}
          />
        )}

        {mutation.isError && (
          <p className="text-sm text-destructive">
            The tide is restless. Please try again in a moment.
          </p>
        )}
      </main>

      <GuardianModal
        open={guardianOpen}
        analysis={analysis}
        onClose={() => setGuardianOpen(false)}
        onAccept={acceptRewrite}
      />
    </div>
  );
}

/* ----------------------------- Compose ----------------------------- */

function ComposeCard({
  message,
  setMessage,
  onRelease,
  pending,
}: {
  message: string;
  setMessage: (v: string) => void;
  onRelease: () => void;
  pending: boolean;
}) {
  return (
    <div className="animate-fade-up grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[1.2fr_1fr]">
      {/* Left: narrative */}
      <div>
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#e8748c]/40 bg-white/70 px-4 py-1.5 font-mono text-[10px] font-bold tracking-[0.25em] text-[#e8748c] uppercase shadow-sm">
          Release a Bottle
        </span>
        <h1 className="font-display text-balance text-4xl leading-tight font-bold italic text-moonlight md:text-6xl">
          What would you like to send into the tide today?
        </h1>
        <p className="mt-4 max-w-md font-medium text-moonlight/80">
          Your bottle is anonymous. AI will read its heart, place it in the
          right ocean region, and send back a gentle bottle from a kindred
          soul.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => setMessage(p)}
              className="glass rounded-full px-4 py-1.5 text-xs font-semibold text-moonlight transition-colors hover:bg-white/90"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Right: bottle interface */}
      <div className="glass-strong relative overflow-hidden rounded-[2rem] p-7 shadow-2xl md:p-8">
        <div
          className="absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-60 blur-3xl"
          style={{ background: "rgba(244,168,126,0.5)" }}
        />
        <div className="relative">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold italic text-moonlight">Your message</h2>
            <span className="rounded-full bg-[#6fc3b4]/20 px-3 py-1 text-[10px] font-bold tracking-wider text-[#2e8a78] uppercase ring-1 ring-[#6fc3b4]/40">
              Anonymous
            </span>
          </div>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 600))}
            placeholder="I hope your heart feels a little lighter tomorrow..."
            className="min-h-[180px] w-full resize-none rounded-2xl border-2 border-white/80 bg-white/70 p-5 font-medium text-moonlight placeholder:text-moonlight/40 focus:border-[#6fc3b4]/60 focus:ring-2 focus:ring-[#6fc3b4]/40 focus:outline-none"
          />

          <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-moonlight/70">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-healing shadow-[0_0_8px_var(--healing)]" />
              Ocean Guardian active
            </span>
            <span>{message.length}/600</span>
          </div>

          <button
            onClick={onRelease}
            disabled={!message.trim() || pending}
            className="mt-6 w-full rounded-full bg-gradient-to-r from-[#f4a87e] via-[#e8748c] to-[#c9a0e6] py-4 text-base font-bold text-white shadow-[0_8px_24px_rgba(232,116,140,0.45)] transition-all hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(232,116,140,0.6)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? "Reading your bottle…" : "🐚 Release into the Tide"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Sailing (wave out) ----------------------------- */

function FoamWave({ direction }: { direction: "up" | "down" }) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 ${
        direction === "up" ? "animate-foam-up bottom-0" : "animate-foam-down top-0"
      }`}
      style={{ height: "120%" }}
    >
      <svg viewBox="0 0 800 400" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="foamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="60%" stopColor="rgba(230,245,255,0.7)" />
            <stop offset="100%" stopColor="rgba(180,220,240,0.2)" />
          </linearGradient>
        </defs>
        <path
          d="M0,80 C120,140 240,30 400,90 C560,150 680,40 800,90 L800,400 L0,400 Z"
          fill="url(#foamGrad)"
        />
        <path
          d="M0,120 C140,180 260,70 420,130 C580,190 700,80 800,140 L800,400 L0,400 Z"
          fill="rgba(255,255,255,0.55)"
        />
      </svg>
    </div>
  );
}

function SailingScene({ message }: { message: string }) {
  return (
    <div className="animate-fade-up relative flex w-full flex-col items-center text-center">
      <div className="relative h-[60vh] w-full max-w-3xl overflow-hidden">
        <FoamWave direction="up" />
        <img
          src={bottleImg}
          alt=""
          width={400}
          height={600}
          className="animate-bottle-out absolute bottom-8 left-1/2 h-48 w-auto"
          style={{
            filter: "drop-shadow(0 10px 20px rgba(28,78,122,0.25))",
          }}
        />
      </div>
      <p className="font-display mt-2 text-2xl italic text-moonlight md:text-3xl">
        A wave carries your bottle out to sea…
      </p>
      <p className="mt-3 max-w-md text-sm text-moonlight/55">
        “{message.slice(0, 90)}
        {message.length > 90 ? "…" : ""}”
      </p>
    </div>
  );
}

function ArrivingScene() {
  return (
    <div className="animate-fade-up relative flex w-full flex-col items-center text-center">
      <div className="relative h-[60vh] w-full max-w-3xl overflow-hidden">
        <FoamWave direction="down" />
        <img
          src={bottleImg}
          alt=""
          width={400}
          height={600}
          className="animate-bottle-in absolute bottom-8 left-1/2 h-48 w-auto"
          style={{
            filter: "drop-shadow(0 10px 24px rgba(28,78,122,0.3))",
          }}
        />
      </div>
      <p className="font-display mt-2 text-2xl italic text-moonlight md:text-3xl">
        A bottle washes onto the shore for you…
      </p>
    </div>
  );
}

/* ----------------------------- Received ----------------------------- */

function ReceivedScene({
  sentRegion,
  sentEmotions,
  sentSummary,
  received,
  onAgain,
}: {
  sentRegion: RegionId;
  sentEmotions: string[];
  sentSummary: string;
  received: { message: string; region: RegionId };
  onAgain: () => void;
}) {
  const sent = getRegion(sentRegion);
  const recv = getRegion(received.region);
  const [opened, setOpened] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => setOpened(true), 700);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="animate-fade-up grid w-full grid-cols-1 gap-6 md:grid-cols-2">
      {/* Sent bottle classification */}
      <div className="glass rounded-[2rem] p-7">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.25em] text-moonlight/40 uppercase">
            Your bottle sailed to
          </span>
          <RegionBadge regionId={sent.id} />
        </div>
        <h3 className="font-display text-2xl italic text-moonlight">
          {sent.name}
        </h3>
        <p className="mt-2 text-sm text-moonlight/60">{sentSummary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {sentEmotions.map((e) => (
            <span
              key={e}
              className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-moonlight/70 ring-1 ring-white/10"
            >
              {e}
            </span>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-2 text-[11px] text-moonlight/40">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-healing" />
          Emotionally matched to a soul in {recv.name}
        </div>
      </div>

      {/* Received bottle */}
      <div
        className="glass-strong relative overflow-hidden rounded-[2rem] p-7"
        style={{
          boxShadow: `0 0 60px ${recv.color}33`,
        }}
      >
        <div
          className="absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-50 blur-3xl"
          style={{ background: recv.color }}
        />
        <div className="relative">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.25em] text-moonlight/40 uppercase">
              A bottle drifts to you from
            </span>
            <RegionBadge regionId={recv.id} />
          </div>

          <div className="flex flex-col items-center text-center">
            <img
              src={bottleImg}
              alt=""
              width={300}
              height={450}
              className={`mx-auto h-32 w-auto transition-all duration-700 ${
                opened ? "animate-float scale-90 opacity-50" : "opacity-100"
              }`}
              style={{
                filter: `drop-shadow(0 0 24px ${recv.color}aa)`,
              }}
            />
            <div
              className={`mt-4 transition-all duration-700 ${
                opened
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`}
            >
              <p className="font-display text-pretty text-xl leading-relaxed italic text-moonlight md:text-2xl">
                “{received.message}”
              </p>
              <p className="mt-4 text-[11px] tracking-wider text-moonlight/40 uppercase">
                — Anonymous, somewhere on the tide
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={onAgain}
            className="flex-1 rounded-full bg-seafoam py-3 font-semibold text-ocean-deep transition-all hover:scale-[1.02] active:scale-95"
          >
            Release Another Bottle
          </button>
          <button
            onClick={onAgain}
            className="glass flex-1 rounded-full py-3 font-medium text-moonlight transition-colors hover:bg-white/10"
          >
            Sail Again
          </button>
        </div>
      </div>
    </div>
  );
}

function RegionBadge({ regionId }: { regionId: RegionId }) {
  const r = getRegion(regionId);
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium"
      style={{
        borderColor: `${r.color}55`,
        background: `${r.color}15`,
        color: r.color,
      }}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ background: r.color, boxShadow: `0 0 10px ${r.color}` }}
      />
      {r.emoji} {r.name}
    </span>
  );
}

/* ----------------------------- Guardian Modal ----------------------------- */

function GuardianModal({
  open,
  analysis,
  onClose,
  onAccept,
}: {
  open: boolean;
  analysis: BottleAnalysis | null;
  onClose: () => void;
  onAccept: () => void;
}) {
  if (!open || !analysis) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ocean-deep/70 px-4 py-6 backdrop-blur-md md:items-center">
      <div className="glass-strong animate-fade-up relative w-full max-w-lg overflow-hidden rounded-[2rem] p-8">
        <div
          className="absolute -top-24 -left-24 h-48 w-48 rounded-full opacity-60 blur-3xl"
          style={{ background: "rgba(153,246,228,0.4)" }}
        />
        <div className="relative">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-healing/30 bg-healing/10 px-3 py-1 font-mono text-[10px] tracking-[0.25em] text-healing uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-healing shadow-[0_0_8px_var(--healing)]" />
            Ocean Guardian
          </div>
          <h3 className="font-display text-2xl leading-snug italic text-moonlight md:text-3xl">
            “This bottle may carry a storm. Would you like to soften its waves
            before it sets sail?”
          </h3>
          <p className="mt-3 text-sm text-moonlight/60">
            {analysis.safetyReason}
          </p>

          {analysis.rewriteSuggestion && (
            <div className="mt-5 rounded-2xl border border-healing/20 bg-healing/5 p-4">
              <div className="mb-2 font-mono text-[10px] tracking-[0.2em] text-healing uppercase">
                Suggested rewrite
              </div>
              <p className="text-sm leading-relaxed text-moonlight/90 italic">
                “{analysis.rewriteSuggestion}”
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onAccept}
              className="flex-1 rounded-full bg-seafoam py-3 font-semibold text-ocean-deep transition-all hover:scale-[1.02] active:scale-95"
            >
              Use this gentler version
            </button>
            <button
              onClick={onClose}
              className="glass flex-1 rounded-full py-3 font-medium text-moonlight transition-colors hover:bg-white/10"
            >
              Let me edit it myself
            </button>
          </div>
          <p className="mt-4 text-center text-[11px] text-moonlight/40">
            Your words are yours. The Guardian only ever invites — never blocks.
          </p>
        </div>
      </div>

      {/* Hidden but accessible: region legend for screen readers */}
      <ul className="sr-only">
        {REGIONS.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
