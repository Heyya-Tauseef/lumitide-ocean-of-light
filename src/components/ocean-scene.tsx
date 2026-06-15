import bottleImg from "@/assets/bottle.png";

/**
 * Ghibli-inspired daylight ocean scene:
 *  - soft daytime sky gradient
 *  - drifting clouds
 *  - layered SVG waves at the bottom
 *  - bottles bobbing along the wave crest line
 */
export function OceanScene({ intensity = 1 }: { intensity?: number }) {
  const clouds = Array.from({ length: 5 });
  const bottles = Array.from({ length: 4 });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ opacity: intensity }}
    >
      {/* Warm sun glow */}
      <div
        className="animate-glow absolute -top-24 right-[12%] h-72 w-72 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,224,158,0.85), rgba(255,210,140,0.35) 45%, transparent 70%)",
        }}
      />

      {/* Drifting fluffy clouds */}
      {clouds.map((_, i) => {
        const top = 6 + i * 9;
        const scale = 0.7 + (i % 3) * 0.25;
        const delay = -i * 18;
        const duration = 80 + (i % 3) * 25;
        return (
          <div
            key={`c-${i}`}
            className="animate-cloud absolute"
            style={{
              top: `${top}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              transform: `scale(${scale})`,
              opacity: 0.85,
            }}
          >
            <Cloud />
          </div>
        );
      })}

      {/* Distant horizon haze */}
      <div
        className="absolute left-0 right-0"
        style={{
          top: "52%",
          height: "10%",
          background:
            "linear-gradient(180deg, rgba(255,244,214,0.6), rgba(180,220,238,0))",
        }}
      />

      {/* Ocean band */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          top: "58%",
          background:
            "linear-gradient(180deg, #8fc8e2 0%, #5fa9cf 40%, #3a7fab 100%)",
        }}
      />

      {/* Sun shimmer on water */}
      <div
        className="absolute"
        style={{
          top: "60%",
          right: "10%",
          width: "240px",
          height: "120px",
          background:
            "radial-gradient(ellipse, rgba(255,236,180,0.6), transparent 70%)",
          filter: "blur(6px)",
        }}
      />

      {/* Bottles riding the wave crests */}
      {bottles.map((_, i) => {
        const top = 60 + (i % 2) * 4;
        const delay = -i * 9;
        const duration = 36 + (i % 3) * 8;
        const scale = 0.32 + (i % 2) * 0.12;
        return (
          <div
            key={`b-${i}`}
            className="animate-drift absolute"
            style={{
              top: `${top}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          >
            <img
              src={bottleImg}
              alt=""
              width={120}
              height={180}
              className="animate-bob"
              style={{
                transform: `scale(${scale})`,
                filter:
                  "drop-shadow(0 6px 10px rgba(28,78,122,0.35)) drop-shadow(0 0 14px rgba(255,224,158,0.5))",
              }}
              loading="lazy"
            />
          </div>
        );
      })}

      {/* Layered SVG waves */}
      <Waves />
    </div>
  );
}

function Cloud() {
  return (
    <svg width="180" height="60" viewBox="0 0 180 60" fill="none">
      <g fill="#ffffff" opacity="0.92">
        <ellipse cx="40" cy="38" rx="34" ry="18" />
        <ellipse cx="78" cy="30" rx="30" ry="22" />
        <ellipse cx="118" cy="36" rx="32" ry="18" />
        <ellipse cx="150" cy="42" rx="22" ry="14" />
      </g>
    </svg>
  );
}

function Waves() {
  // Three stacked wave layers — each is a 200% wide SVG so it can scroll
  // seamlessly via the wave-shift keyframe.
  const layers = [
    { color: "rgba(255,255,255,0.55)", top: "62%", duration: "11s", delay: "0s", h: 70 },
    { color: "rgba(143,200,226,0.85)", top: "70%", duration: "14s", delay: "-3s", h: 90 },
    { color: "#4f96bf", top: "78%", duration: "17s", delay: "-6s", h: 110 },
    { color: "#2e6a9b", top: "86%", duration: "20s", delay: "-9s", h: 130 },
  ];
  return (
    <>
      {layers.map((l, i) => (
        <div
          key={i}
          className="animate-wave absolute left-0"
          style={{
            top: l.top,
            width: "200%",
            height: l.h,
            animationDuration: l.duration,
            animationDelay: l.delay,
          }}
        >
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            width="100%"
            height="100%"
          >
            <path
              d="M0,60 C180,110 360,10 540,50 C720,90 900,20 1080,60 C1260,100 1350,40 1440,60 L1440,120 L0,120 Z M1440,60 C1620,110 1800,10 1980,50 C2160,90 2340,20 2520,60 C2700,100 2790,40 2880,60 L2880,120 L1440,120 Z"
              fill={l.color}
            />
          </svg>
        </div>
      ))}
    </>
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
        <span className="font-display text-2xl italic tracking-tight text-moonlight">
          Lumitide
        </span>
      </a>
      <div className="hidden items-center gap-8 text-sm font-medium tracking-wide text-moonlight/60 md:flex">
        <a href="/#regions" className="transition-colors hover:text-moonlight">
          The Sea
        </a>
        <a href="/#ai" className="transition-colors hover:text-moonlight">
          AI Currents
        </a>
        <a href="/#guardian" className="transition-colors hover:text-moonlight">
          Guardian
        </a>
      </div>
      <a
        href="/tide"
        className="rounded-full bg-seafoam px-5 py-2 text-sm font-semibold text-ocean-deep shadow-[0_0_24px_rgba(111,195,180,0.5)] transition-transform hover:scale-105 active:scale-95"
      >
        Enter
      </a>
    </nav>
  );
}
