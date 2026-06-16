import { createFileRoute, Link } from "@tanstack/react-router";
import { OceanScene, SiteNav } from "@/components/ocean-scene";
import { REGIONS } from "@/lib/regions";
import planktonImg from "@/assets/landing-bottle.jpg";
import bottleImg from "@/assets/bottle-pastel.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lumitide — Where gentle thoughts drift beyond the horizon" },
      {
        name: "description",
        content:
          "Anonymous AI-powered mental wellness. Send a glowing bottle into a bioluminescent sea, and receive one back from someone who feels what you feel.",
      },
      { property: "og:title", content: "Lumitide" },
      {
        property: "og:description",
        content:
          "Send a comforting thought. Receive one in return. AI-matched emotional support, no signups, no identities.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#1f586f]">
      <OceanScene />
      <SiteNav />

      {/* Hero */}
      <section className="relative z-20 flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div className="animate-fade-up max-w-4xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-seafoam/30 bg-seafoam/5 px-4 py-1.5 font-mono text-[10px] tracking-[0.25em] text-seafoam uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-seafoam shadow-[0_0_8px_rgba(167,215,197,0.8)]" />
            Anonymous Safe Haven
          </span>
          <h1 className="font-display text-balance text-5xl leading-[1.05] italic sm:text-7xl md:text-8xl">
            Where gentle thoughts
            <br />
            drift beyond the horizon.
          </h1>
          <p className="text-pretty mx-auto mt-8 max-w-xl text-lg font-medium leading-relaxed text-[#1f586f]/80 md:text-xl">
            Share a comforting thought. Receive one in return. Experience
            meaningful emotional connections through the tide.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/onboarding"
              className="rounded-full bg-gradient-to-r from-[#f4a87e] via-[#e8748c] to-[#c9a0e6] px-10 py-4 font-bold text-white shadow-[0_10px_30px_rgba(232,116,140,0.45)] transition-all hover:scale-105 active:scale-95"
            >
              Enter Lumitide
            </Link>
            <a
              href="#ai"
              className="rounded-full border-2 border-white/80 bg-white/60 px-10 py-4 font-semibold text-[#1f586f] backdrop-blur-md transition-all hover:bg-white/80"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 opacity-40">
          <div className="h-12 w-px animate-pulse bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Mood Regions */}
      <section
        id="regions"
        className="relative z-20 px-6 py-28 md:py-36"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <span className="mb-4 block font-mono text-[10px] tracking-[0.3em] text-seafoam uppercase">
              Emotional Geography
            </span>
            <h2 className="font-display text-4xl italic md:text-5xl">
              The Six Regions of Feeling
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-moonlight/50">
              Every bottle is read by AI and gently placed into the ocean region
              that matches its heart.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((r) => (
              <div
                key={r.id}
                className="glass group rounded-[2rem] p-8 transition-all hover:-translate-y-1 hover:bg-white/10"
              >
                <div
                  className="mb-6 h-4 w-4 rounded-full"
                  style={{
                    background: r.color,
                    boxShadow: `0 0 24px ${r.color}`,
                  }}
                />
                <h3 className="font-display mb-2 text-xl italic">{r.name}</h3>
                <p className="text-sm leading-relaxed text-moonlight/55">
                  {r.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section id="ai" className="relative z-20 px-6 py-28 md:py-36">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center gap-12 md:flex-row md:gap-16">
            <div className="flex-1">
              <img
                src={planktonImg}
                alt="Bioluminescent plankton swirling in deep water"
                width={800}
                height={1000}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl ring-1 ring-white/10"
              />
            </div>
            <div className="flex-1 space-y-12">
              <Feature
                kicker="Core Innovation"
                title="Emotion Classification"
                body="Our AI senses the heart behind your words, guiding your bottle to its natural home among kindred spirits."
              />
              <Feature
                kicker="Safety First"
                title="Ocean Guardian"
                body="A compassionate sentinel that keeps the tides gentle. It helps soften the storms of heavy words before they set sail — never with blame, always with care."
              />
              <Feature
                kicker="The Collective"
                title="Emotional Matching"
                body="Not just random. AI pairs your bottle with one that offers exactly the comfort, gratitude, or hope you need to receive."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Guardian quote */}
      <section
        id="guardian"
        className="relative z-20 px-6 py-28 md:py-36"
      >
        <div className="mx-auto max-w-2xl">
          <div className="glass-strong relative overflow-hidden rounded-[2.5rem] p-12 text-center md:p-16">
            <div
              className="absolute -top-24 -left-24 h-48 w-48 rounded-full opacity-60 blur-3xl"
              style={{ background: "rgba(167,215,197,0.35)" }}
            />
            <div className="relative">
              <img
                src={bottleImg}
                alt=""
                width={120}
                height={180}
                loading="lazy"
                className="animate-float mx-auto mb-6 h-28 w-auto opacity-90"
              />
              <p className="font-display text-2xl leading-relaxed text-seafoam italic md:text-3xl">
                “This bottle may carry a storm. Would you like to soften its
                waves before it sets sail?”
              </p>
              <p className="mt-6 text-sm text-moonlight/55">
                The Ocean Guardian helps you find gentler words when emotions
                run high — never blocking, always inviting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <footer className="relative z-20 px-6 py-28 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-4xl italic md:text-5xl">
            Ready to let your thoughts drift?
          </h2>
          <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <Link
              to="/onboarding"
              className="rounded-full bg-gradient-to-r from-[#f4a87e] via-[#e8748c] to-[#c9a0e6] px-12 py-5 font-bold text-white shadow-[0_10px_30px_rgba(232,116,140,0.45)] transition-all hover:scale-105 active:scale-95"
            >
              Launch a Bottle
            </Link>
            <p className="text-sm font-semibold tracking-wide text-[#1f586f]/70">
              No accounts. No identities. Just feelings.
            </p>
          </div>
          <div className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-12 md:flex-row">
            <div className="font-display text-xl italic opacity-60">
              Lumitide
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] opacity-30">
              © 2026 Emotional Ocean Ecosystem
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Feature({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <div>
      <div className="mb-2 font-mono text-[10px] tracking-[0.2em] text-seafoam uppercase">
        {kicker}
      </div>
      <h3 className="font-display mb-3 text-2xl italic">{title}</h3>
      <p className="text-pretty text-sm leading-relaxed text-moonlight/60">
        {body}
      </p>
    </div>
  );
}
