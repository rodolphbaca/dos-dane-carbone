"use client";

import { FormEvent, useState } from "react";

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; recipient: string }
  | { kind: "error"; message: string };

export function SecretSantaForm() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = name.trim();
    if (!trimmed) {
      setStatus({ kind: "error", message: "Indique ton prénom." });
      return;
    }

    setStatus({ kind: "loading" });

    try {
      const response = await fetch("/api/draw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
        credentials: "same-origin",
      });

      const data = (await response.json()) as {
        recipient?: string;
        error?: string;
      };

      if (!response.ok || !data.recipient) {
        setStatus({
          kind: "error",
          message: data.error ?? "Une erreur est survenue.",
        });
        return;
      }

      setStatus({ kind: "success", recipient: data.recipient });
    } catch {
      setStatus({
        kind: "error",
        message: "Impossible de joindre le serveur. Réessaie.",
      });
    }
  }

  function reset() {
    setName("");
    setStatus({ kind: "idle" });
  }

  const isLoading = status.kind === "loading";
  const isSuccess = status.kind === "success";

  return (
    <div className="w-full max-w-md">
      {!isSuccess ? (
        <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
          <p className="text-center font-sans text-[0.95rem] leading-relaxed text-[var(--muted)] sm:text-base">
            Entre ton prénom pour découvrir à qui tu offres un cadeau cette
            année.
          </p>

          <label className="flex flex-col gap-2.5">
            <span className="font-sans text-sm tracking-wide text-[var(--muted)]">
              Ton prénom
            </span>
            <input
              type="text"
              name="name"
              autoComplete="given-name"
              autoCapitalize="words"
              spellCheck={false}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (status.kind === "error") setStatus({ kind: "idle" });
              }}
              disabled={isLoading}
              placeholder="Ex. Armelle"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 font-sans text-base text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted-soft)] focus:border-[var(--accent-soft)] focus:ring-2 focus:ring-[var(--accent-glow)] disabled:opacity-60"
            />
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="group relative overflow-hidden rounded-xl bg-[var(--accent)] px-6 py-3.5 font-sans text-base font-medium text-[var(--accent-ink)] shadow-[0_12px_32px_rgba(143,42,42,0.4)] transition hover:bg-[var(--accent-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)] disabled:cursor-wait disabled:opacity-70"
          >
            <span className="relative z-10">
              {isLoading ? "Tirage en cours…" : "Découvrir mon cadeau"}
            </span>
          </button>

          {status.kind === "error" && (
            <p
              role="alert"
              aria-live="polite"
              className="animate-fade-in -mt-2 text-center font-sans text-sm text-[var(--error)]"
            >
              {status.message}
            </p>
          )}
        </form>
      ) : (
        <div className="animate-reveal flex flex-col items-center gap-6 text-center">
          <p className="font-sans text-sm tracking-[0.18em] uppercase text-[var(--gold)]">
            Tu offres un cadeau à
          </p>
          <p className="font-display text-5xl leading-none tracking-tight text-[var(--foreground)] sm:text-6xl">
            {status.recipient}
          </p>
          <div
            className="h-px w-16 bg-gradient-to-r from-transparent via-[var(--accent-soft)] to-transparent"
            aria-hidden="true"
          />
          <p className="max-w-xs font-sans text-sm leading-relaxed text-[var(--muted)]">
            Garde ce secret jusqu’au jour J. Un seul regard, pour toi seul.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-2 font-sans text-sm text-[var(--muted)] underline-offset-4 transition hover:text-[var(--accent-soft)] hover:underline"
          >
            Ce n’est pas moi
          </button>
          <p className="max-w-xs font-sans text-xs leading-relaxed text-[var(--muted-soft)]">
            Sur cet appareil, un seul prénom peut découvrir son destinataire.
          </p>
        </div>
      )}
    </div>
  );
}
