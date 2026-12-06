import { SecretSantaForm } from "@/components/SecretSantaForm";
import { Snowfall } from "@/components/Snowfall";

export default function HomePage() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 py-16 sm:px-8">
      <div className="hero-scene" aria-hidden="true" />
      <div className="hero-veil" aria-hidden="true" />
      <div
        className="candle-glow right-[8%] top-[42%] hidden sm:block"
        aria-hidden="true"
      />
      <Snowfall />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center gap-10">
        <header className="animate-rise flex flex-col items-center gap-4 text-center">
          <p className="font-sans text-[0.7rem] font-medium tracking-[0.28em] uppercase text-[var(--gold)]">
            Secret Santa
          </p>
          <h1 className="font-display text-[clamp(3rem,12vw,4.75rem)] leading-[0.92] tracking-tight text-[var(--foreground)] drop-shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
            Noël
            <span className="block text-[var(--accent-soft)]">2026</span>
          </h1>
          <div
            className="h-px w-20 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
            aria-hidden="true"
          />
        </header>

        <section
          className="animate-rise-delay w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-[0_28px_90px_rgba(8,3,2,0.55)] backdrop-blur-md sm:p-8"
          aria-label="Découvrir ton destinataire"
        >
          <SecretSantaForm />
        </section>

        <footer className="animate-rise-late font-sans text-xs tracking-wide text-[var(--muted-soft)]">
          Un seul secret. Pour toute la famille.
        </footer>
      </div>
    </main>
  );
}
