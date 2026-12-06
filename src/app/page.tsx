import { SecretSantaForm } from "@/components/SecretSantaForm";
import { Snowfall } from "@/components/Snowfall";

export default function HomePage() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 py-16 sm:px-8">
      <div className="night-sky" aria-hidden="true" />
      <Snowfall />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center gap-10">
        <header className="animate-rise flex flex-col items-center gap-4 text-center">
          <p className="font-sans text-[0.7rem] font-medium tracking-[0.28em] uppercase text-[var(--accent)]">
            Secret Santa
          </p>
          <h1 className="font-display text-[clamp(2.75rem,10vw,4.25rem)] leading-[0.95] tracking-tight text-[var(--foreground)]">
            Dos d’âne
            <span className="block text-[var(--accent)]">Carbone</span>
          </h1>
          <p className="max-w-sm font-sans text-base leading-relaxed text-[var(--muted)] sm:text-[1.05rem]">
            Entre ton prénom pour découvrir à qui tu offres un cadeau cette
            année.
          </p>
        </header>

        <section
          className="animate-rise-delay w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-8"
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
