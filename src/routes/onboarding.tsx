import { createFileRoute, Link } from "@tanstack/react-router";
import { OceanScene } from "@/components/ocean-scene";
import bottleImg from "@/assets/bottle.png";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Begin your journey — Lumitide" },
      {
        name: "description",
        content:
          "No signup, no login, no email. Just step into the tide and begin.",
      },
    ],
  }),
  component: OnboardingPage,
});

function OnboardingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <OceanScene intensity={0.8} />
      <main className="relative z-20 flex min-h-screen items-center justify-center px-6 py-16">
        <div className="glass-strong animate-fade-up w-full max-w-lg rounded-[2.5rem] p-10 text-center md:p-14">
          <img
            src={bottleImg}
            alt="A softly glowing glass bottle floating on dark water"
            width={400}
            height={600}
            className="animate-float mx-auto h-56 w-auto"
          />
          <p className="font-display mt-6 text-balance text-2xl leading-relaxed italic text-moonlight md:text-3xl">
            “The sea remembers nothing forever, but every feeling matters for a
            moment.”
          </p>
          <div className="mt-10 flex flex-col items-center gap-3">
            <Link
              to="/tide"
              className="w-full rounded-full bg-seafoam px-8 py-4 font-semibold text-ocean-deep shadow-[0_0_30px_rgba(167,215,197,0.4)] transition-all hover:scale-[1.02] active:scale-95"
            >
              Begin Journey
            </Link>
            <p className="text-xs tracking-wide text-moonlight/40">
              No signup. No login. No email. Just you and the sea.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
