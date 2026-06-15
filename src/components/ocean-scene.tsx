import bottleImg from "@/assets/bottle.png";

/**
 * Ambient ocean scene: drifting bottles, blurred glows, twinkling particles.
 * Pure decoration — sits behind page content.
 */
export function OceanScene({ intensity = 1 }: { intensity?: number }) {
  const stars = Array.from({ length: 28 });
  const bottles = Array.from({ length: 4 });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Blurred ambient blobs */}
      <div
        className="animate-glow absolute -top-[20%] -left-[10%] h-[60%] w-[60%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(92,131,116,0.35), transparent 60%)",
          opacity: 0.6 * intensity,
        }}
      />
      <div
        className="animate-glow absolute top-[40%] -right-[10%] h-[55%] w-[55%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(192,132,252,0.22), transparent 60%)",
          animationDelay: "-3s",
          opacity: 0.6 * intensity,
        }}
      />
      <div
        className="animate-glow absolute bottom-[5%] left-[30%] h-[40%] w-[50%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(167,215,197,0.20), transparent 65%)",
          animationDelay: "-6s",
          opacity: 0.7 * intensity,
        }}
      />

      {/* Star particles */}
      {stars.map((_, i) => {
        const top = (i * 37) % 100;
        const left = (i * 53) % 100;
        const size = 1 + ((i * 7) % 3);
        const delay = (i % 6) * 0.5;
        return (
          <span
            key={i}
            className="animate-twinkle absolute rounded-full bg-white"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
              boxShadow: "0 0 6px rgba(255,255,255,0.8)",
            }}
          />
        );
      })}

      {/* Drifting bottles across the horizon */}
      {bottles.map((_, i) => {
        const top = 30 + i * 14;
        const delay = i * 7;
        const scale = 0.35 + (i % 2) * 0.15;
        return (
          <img
            key={i}
            src={bottleImg}
            alt=""
            width={120}
            height={180}
            className="animate-drift absolute opacity-70"
            style={{
              top: `${top}%`,
              animationDelay: `-${delay}s`,
              transform: `scale(${scale})`,
              filter: "drop-shadow(0 0 18px rgba(253,224,71,0.35))",
            }}
            loading="lazy"
          />
        );
      })}

      {/* Bottom gradient veil */}
      <div className="absolute bottom-0 h-1/2 w-full bg-gradient-to-t from-[#050f24] via-[#0a1d3a]/70 to-transparent" />
    </div>
  );
}

export function SiteNav() {
  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-5 md:px-10">
      <a href="/" className="flex items-center gap-2">
        <span
          className="inline-block h-3 w-3 rounded-full bg-seafoam"
          style={{ boxShadow: "0 0 14px rgba(167,215,197,0.7)" }}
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
        className="rounded-full bg-seafoam px-5 py-2 text-sm font-semibold text-ocean-deep shadow-[0_0_24px_rgba(167,215,197,0.35)] transition-transform hover:scale-105 active:scale-95"
      >
        Enter
      </a>
    </nav>
  );
}
