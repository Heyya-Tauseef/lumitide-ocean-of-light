import beachBg from "@/assets/beach-bg.jpg";

/**
 * Animated pastel beach scene:
 *  - watercolor beach as static base
 *  - three layered SVG foam waves that crash and recede continuously
 *  - drifting shells / starfish along the shoreline
 *  - sparkles on the sand
 */
export function OceanScene({ intensity = 1 }: { intensity?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ opacity: intensity }}
    >
      <img
        src={beachBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Animated foam wave layers — ride across the diagonal shoreline */}
      <FoamLayer top="20%" duration="9s" delay="0s" opacity={0.95} />
      <FoamLayer top="32%" duration="13s" delay="-3s" opacity={0.75} />
      <FoamLayer top="44%" duration="17s" delay="-7s" opacity={0.55} />

      {/* Drifting shells / starfish along the shore */}
      <DriftItem top="58%" duration="38s" delay="-2s">
        <Shell />
      </DriftItem>
      <DriftItem top="72%" duration="46s" delay="-12s">
        <Starfish />
      </DriftItem>
      <DriftItem top="82%" duration="52s" delay="-22s">
        <Conch />
      </DriftItem>
      <DriftItem top="65%" duration="42s" delay="-30s">
        <Starfish small />
      </DriftItem>

      {/* Sparkles */}
      {Array.from({ length: 18 }).map((_, i) => {
        const top = (i * 53) % 95;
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

function FoamLayer({
  top,
  duration,
  delay,
  opacity,
}: {
  top: string;
  duration: string;
  delay: string;
  opacity: number;
}) {
  return (
    <div
      className="animate-wave absolute left-0"
      style={{
        top,
        width: "200%",
        height: "140px",
        animationDuration: duration,
        animationDelay: delay,
        opacity,
      }}
    >
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
      >
        <defs>
          <linearGradient id={`foam-${duration}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="55%" stopColor="rgba(232,245,252,0.55)" />
            <stop offset="100%" stopColor="rgba(180,220,240,0)" />
          </linearGradient>
        </defs>
        <path
          d="M0,70 C160,120 320,20 540,60 C760,100 920,30 1140,70 C1300,100 1380,50 1440,70 L1440,140 L0,140 Z M1440,70 C1600,120 1760,20 1980,60 C2200,100 2360,30 2580,70 C2740,100 2820,50 2880,70 L2880,140 L1440,140 Z"
          fill={`url(#foam-${duration})`}
        />
      </svg>
    </div>
  );
}

function DriftItem({
  top,
  duration,
  delay,
  children,
}: {
  top: string;
  duration: string;
  delay: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="animate-drift absolute"
      style={{
        top,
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
