import { SecretSantaForm } from "@/components/SecretSantaForm";
import { Snowfall } from "@/components/Snowfall";

export default function HomePage() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 py-16 sm:px-8">
      <div className="night-sky" aria-hidden="true" />
      <div
        className="ember-glow left-1/2 top-[18%] -translate-x-1/2"
        aria-hidden="true"
      />
      <Snowfall />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center gap-10">
        <header className="animate-rise flex flex-col items-center gap-4 text-center">
          <p className="font-sans text-[0.7rem] font-medium tracking-[0.28em] uppercase text-[var(--gold)]">
            Secret Santa
          </p>
          <h1 className="font-display text-[clamp(3rem,12vw,4.75rem)] leading-[0.92] tracking-tight text-[var(--foreground)]">
            Noël
            <span className="block text-[var(--accent-soft)]">2026</span>
          </h1>
          <div
            className="h-px w-20 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
            aria-hidden="true"
          />
        </header>

        <section
          className="animate-rise-delay w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)]/85 p-6 shadow-[0_24px_80px_rgba(40,10,14,0.45)] backdrop-blur-md sm:p-8"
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
