import type { ReactNode } from "react";
import bottleImg from "@/assets/bottle-pastel.png";

/**
 * Animated storybook shore:
 *  - no static photo base; the background itself moves
 *  - layered ocean swells crash onto sand and recede continuously
 *  - shells, foam, glints, and bottles drift with the same tide
 */
export function OceanScene({
  intensity = 1,
  phase = "compose",
}: {
  intensity?: number;
  phase?: "compose" | "sailing" | "arriving" | "received";
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ocean-scene ocean-scene--${phase}`}
      style={{ opacity: intensity }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#bfe8fb_0%,#eaf8ff_24%,#a6ddea_45%,#f7dfaa_78%,#efc98a_100%)]" />
      <div className="animate-sun-breathe absolute top-[8%] right-[14%] h-32 w-32 rounded-full bg-[#fff1aa]/80 blur-xl" />
      <div className="animate-cloud-slow absolute top-[10%] left-[-18rem] h-16 w-72 rounded-full bg-white/65 blur-md" />
      <div className="animate-cloud-slower absolute top-[20%] left-[-22rem] h-12 w-96 rounded-full bg-white/45 blur-lg" />

      <div className="absolute inset-x-0 top-[23%] bottom-[16%] overflow-hidden">
        <div className="animate-sea-breathe absolute inset-0 bg-[linear-gradient(180deg,rgba(82,180,211,0.9)_0%,rgba(66,166,197,0.78)_42%,rgba(52,144,179,0.62)_100%)]" />
        <div className="animate-current absolute inset-0 opacity-40" />
        <Glint top="18%" delay="-1s" />
        <Glint top="42%" delay="-5s" />
        <Glint top="66%" delay="-9s" />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[54%] bg-[linear-gradient(155deg,rgba(247,223,170,0)_0%,rgba(247,223,170,0.78)_36%,rgba(239,201,138,0.96)_100%)]" />

      <CrashingWave className="bottom-[30%] animate-crash-a" opacity={0.72} tint="a" />
      <CrashingWave className="bottom-[20%] animate-crash-b" opacity={0.86} tint="b" />
      <CrashingWave className="bottom-[10%] animate-crash-c" opacity={0.96} tint="c" />
      <FoamStreak className="bottom-[37%] animate-foam-drift-a" />
      <FoamStreak className="bottom-[26%] animate-foam-drift-b" />
      <FoamStreak className="bottom-[15%] animate-foam-drift-c" />

      <SceneBottle className="animate-bg-bottle-drift left-[8%] bottom-[35%] h-20 opacity-70" delay="-9s" />
      <SceneBottle className="animate-bg-bottle-drift left-[58%] bottom-[24%] h-16 opacity-55" delay="-21s" />
      {(phase === "sailing" || phase === "arriving") && (
        <SceneBottle
          className={`left-1/2 bottom-[18%] h-36 drop-shadow-[0_18px_24px_rgba(31,88,111,0.25)] ${
            phase === "sailing" ? "animate-background-bottle-out" : "animate-background-bottle-in"
          }`}
        />
      )}

      <DriftItem bottom="12%" duration="34s" delay="-2s">
        <Shell />
      </DriftItem>
      <DriftItem bottom="7%" duration="44s" delay="-12s">
        <Starfish />
      </DriftItem>
      <DriftItem bottom="18%" duration="50s" delay="-22s">
        <Conch />
      </DriftItem>
      <DriftItem bottom="4%" duration="39s" delay="-30s">
        <Starfish small />
      </DriftItem>

      {Array.from({ length: 18 }).map((_, i) => {
        const top = 58 + ((i * 17) % 38);
        const left = (i * 37) % 95;
        const delay = (i % 6) * 0.5;
        return (
          <span
            key={i}
            className="animate-twinkle absolute h-1.5 w-1.5 rounded-full bg-white"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              animationDelay: `${delay}s`,
              boxShadow: "0 0 8px rgba(255,255,255,0.9)",
            }}
          />
        );
      })}
    </div>
  );
}

function CrashingWave({
  className,
  opacity,
  tint,
}: {
  className: string;
  opacity: number;
  tint: "a" | "b" | "c";
}) {
  return (
    <div className={`absolute left-[-10%] h-[34%] w-[120%] ${className}`} style={{ opacity }}>
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={`wave-${tint}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.98)" />
            <stop offset="28%" stopColor="rgba(223,248,255,0.92)" />
            <stop offset="62%" stopColor="rgba(100,192,216,0.72)" />
            <stop offset="100%" stopColor="rgba(56,150,187,0.08)" />
          </linearGradient>
        </defs>
        <path
          d="M0,128 C120,62 238,188 360,105 C498,12 622,166 744,92 C890,0 1030,164 1164,95 C1284,34 1370,78 1440,46 L1440,360 L0,360 Z"
          fill={`url(#wave-${tint})`}
        />
        <path
          d="M0,98 C140,142 238,56 378,104 C520,154 638,58 792,108 C948,160 1080,50 1240,108 C1328,140 1388,114 1440,94"
          stroke="rgba(255,255,255,0.96)"
          strokeWidth="20"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M28,150 C156,188 278,118 402,166 C550,222 690,124 830,176 C994,236 1148,120 1324,170"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="38 32"
          fill="none"
        />
      </svg>
    </div>
  );
}

function FoamStreak({ className }: { className: string }) {
  return (
    <div className={`absolute left-[-15%] h-16 w-[130%] ${className}`}>
      <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0,54 C96,18 184,86 292,48 C404,8 514,84 626,44 C750,0 858,78 980,42 C1088,10 1150,48 1200,32"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M30,74 C150,42 242,90 360,66 C492,38 578,88 702,64 C832,38 926,86 1058,58"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="30 24"
          fill="none"
        />
      </svg>
    </div>
  );
}

function Glint({ top, delay }: { top: string; delay: string }) {
  return (
    <span
      className="animate-water-glint absolute left-[-20%] h-px w-52 bg-white/80 shadow-[0_0_20px_rgba(255,255,255,0.9)]"
      style={{ top, animationDelay: delay }}
    />
  );
}

function SceneBottle({ className, delay = "0s" }: { className: string; delay?: string }) {
  return (
    <img
      src={bottleImg}
      alt=""
      className={`absolute w-auto ${className}`}
      style={{ animationDelay: delay }}
    />
  );
}

function DriftItem({
  bottom,
  duration,
  delay,
  children,
}: {
  bottom: string;
  duration: string;
  delay: string;
  children: ReactNode;
}) {
  return (
    <div
      className="animate-shell-drift absolute"
      style={{
        bottom,
        animationDuration: duration,
        animationDelay: delay,
      }}
    >
      <div className="animate-bob">{children}</div>
    </div>
  );
}

function Shell() {
  return (
    <svg width="56" height="52" viewBox="0 0 56 52" fill="none">
      <path
        d="M28 4 C42 4 52 18 52 32 C52 42 44 48 28 48 C12 48 4 42 4 32 C4 18 14 4 28 4 Z"
        fill="#fbd4d8"
        stroke="#e8a4ad"
        strokeWidth="1"
      />
      {[10, 18, 28, 38, 46].map((x) => (
        <path
          key={x}
          d={`M28 6 Q${x} 30 ${x} 46`}
          stroke="#e8a4ad"
          strokeWidth="0.8"
          fill="none"
        />
      ))}
    </svg>
  );
}

function Starfish({ small }: { small?: boolean }) {
  const s = small ? 0.7 : 1;
  return (
    <svg
      width={48 * s}
      height={48 * s}
      viewBox="0 0 48 48"
      fill="none"
    >
      <path
        d="M24 4 L29 18 L44 19 L32 28 L36 43 L24 35 L12 43 L16 28 L4 19 L19 18 Z"
        fill="#f4a87e"
        stroke="#c87b56"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {[0, 72, 144, 216, 288].map((r) => (
        <circle
          key={r}
          cx="24"
          cy="14"
          r="1.2"
          fill="#fff5e6"
          transform={`rotate(${r} 24 24)`}
        />
      ))}
    </svg>
  );
}

function Conch() {
  return (
    <svg width="58" height="44" viewBox="0 0 58 44" fill="none">
      <path
        d="M6 30 Q14 8 32 10 Q52 12 54 26 Q52 38 36 40 Q18 42 6 30 Z"
        fill="#e8d4c0"
        stroke="#b89878"
        strokeWidth="1"
      />
      <path
        d="M14 28 Q22 16 34 18 Q44 20 44 28"
        stroke="#b89878"
        strokeWidth="0.8"
        fill="none"
      />
    </svg>
  );
}

export function SiteNav() {
  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-5 md:px-10">
      <a href="/" className="flex items-center gap-2">
        <span
          className="inline-block h-3 w-3 rounded-full bg-seafoam"
          style={{ boxShadow: "0 0 14px rgba(111,195,180,0.7)" }}
        />
        <span className="font-display text-2xl font-bold italic tracking-tight text-moonlight">
          Lumitide
        </span>
      </a>
      <a
        href="/tide"
        className="rounded-full bg-gradient-to-r from-[#f4a87e] to-[#e8748c] px-5 py-2 text-sm font-bold text-white shadow-[0_6px_20px_rgba(232,116,140,0.4)] transition-transform hover:scale-105 active:scale-95"
      >
        Enter
      </a>
    </nav>
  );
}
