import beachBg from "@/assets/beach-bg.jpg";

/**
 * Soft pastel watercolor beach — uses the generated illustration as the
 * full-bleed background so the look matches the reference image.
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
        style={{ objectPosition: "center" }}
      />
      {/* Subtle warm overlay to keep text readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,250,240,0.15) 0%, rgba(255,238,224,0.05) 50%, rgba(255,228,210,0.25) 100%)",
        }}
      />
      {/* Sparkle twinkles */}
      {Array.from({ length: 14 }).map((_, i) => {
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
