import bottleImg from "@/assets/bottle-pastel.png";
import beachVideo from "@/assets/beach-loop.mp4.asset.json";
import beachPoster from "@/assets/beach-ref.jpg.asset.json";

/**
 * Photorealistic animated shoreline.
 * A looping cinematic beach video is the live background; bottles ride
 * the same wave motion when sending/receiving messages.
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
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={(beachVideo as { url: string }).url}
        poster={(beachPoster as { url: string }).url}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      {/* Light pastel wash to lift text contrast without darkening the scene */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,247,235,0.18)_0%,rgba(255,247,235,0)_30%,rgba(255,237,214,0.18)_100%)]" />

      {/* Ambient drifting bottles in the background ocean */}
      <img
        src={bottleImg}
        alt=""
        className="animate-bg-bottle-drift absolute left-[8%] bottom-[34%] h-16 opacity-70"
        style={{ animationDelay: "-9s" }}
      />
      <img
        src={bottleImg}
        alt=""
        className="animate-bg-bottle-drift absolute left-[58%] bottom-[22%] h-12 opacity-55"
        style={{ animationDelay: "-21s" }}
      />

      {/* Foreground bottle synchronized with send/receive phases */}
      {(phase === "sailing" || phase === "arriving") && (
        <img
          src={bottleImg}
          alt=""
          className={`absolute left-1/2 bottom-[20%] h-32 w-auto drop-shadow-[0_18px_24px_rgba(31,88,111,0.25)] ${
            phase === "sailing" ? "animate-background-bottle-out" : "animate-background-bottle-in"
          }`}
        />
      )}
    </div>
  );
}

export function SiteNav() {
  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-5 md:px-10">
      <a href="/" className="flex items-center gap-2">
        <span
          className="inline-block h-3 w-3 rounded-full bg-[#6fc3b4]"
          style={{ boxShadow: "0 0 14px rgba(111,195,180,0.8)" }}
        />
        <span className="font-display text-2xl font-bold italic tracking-tight text-[#1f586f] drop-shadow-[0_1px_2px_rgba(255,255,255,0.6)]">
          Lumitide
        </span>
      </a>
      <a
        href="/tide"
        className="rounded-full bg-gradient-to-r from-[#f4a87e] to-[#e8748c] px-5 py-2 text-sm font-bold text-white shadow-[0_6px_20px_rgba(232,116,140,0.45)] transition-transform hover:scale-105 active:scale-95"
      >
        Enter
      </a>
    </nav>
  );
}
