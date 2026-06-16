import beachVideo from "@/assets/beach-loop.mp4.asset.json";
import beachPoster from "@/assets/beach-ref.jpg.asset.json";
import logoMark from "@/assets/lumitide-mark.png";
import bottleImg from "@/assets/bottle-pastel.png";

/**
 * Photorealistic animated shoreline backdrop.
 * Bottles only appear in the foreground during the send/receive phases.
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
      {/* Soft pastel sky/sand backdrop so the video can sit un-cropped */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #ffe8c9 0%, #ffd9b8 28%, #f9c9b0 55%, #f6b59a 100%)",
        }}
      />

      <video
        className="absolute inset-x-0 bottom-0 top-[12%] h-[88%] w-full object-cover"
        style={{ objectPosition: "center 35%" }}
        src={(beachVideo as { url: string }).url}
        poster={(beachPoster as { url: string }).url}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Pastel sky band that fades into the top of the video to hide the seam */}
      <div className="absolute inset-x-0 top-0 h-[28%] bg-[linear-gradient(180deg,rgba(255,232,201,1)_0%,rgba(255,232,201,0.85)_45%,rgba(255,232,201,0)_100%)]" />

      {/* Gentle warm wash for contrast */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,247,235,0.12)_0%,rgba(255,247,235,0)_30%,rgba(255,237,214,0.18)_100%)]" />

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
    <nav className="fixed top-4 left-4 z-50 md:top-6 md:left-8">
      <a
        href="/"
        className="group relative flex items-center gap-3 rounded-2xl px-4 py-2.5 transition-transform hover:-rotate-1"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(255,232,201,0.88) 100%)",
          border: "1.5px solid rgba(255,255,255,0.9)",
          boxShadow:
            "0 10px 30px rgba(244,168,126,0.25), inset 0 1px 0 rgba(255,255,255,0.9)",
        }}
      >
        <span
          className="absolute -inset-px -z-10 rounded-2xl opacity-60 blur-md"
          style={{ background: "linear-gradient(135deg,#f4a87e,#6fc3b4)" }}
        />
        <img
          src={logoMark}
          alt=""
          className="h-8 w-8 drop-shadow-[0_2px_4px_rgba(31,88,111,0.18)]"
        />
        <span className="font-display text-2xl font-bold italic tracking-tight text-[#1c4e7a]">
          Lumitide
        </span>
      </a>
    </nav>
  );
}
