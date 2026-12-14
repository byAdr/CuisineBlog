"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import { SITE } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    if (!SITE.newsletterEndpoint) {
      setStatus("error");
      setMessage("L'inscription n'est pas encore activée sur ce site.");
      return;
    }
    setStatus("loading");
    try {
      const response = await fetch(SITE.newsletterEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: data.get("email"), source: "sillon-blog" }),
      });
      if (response.ok) {
        setStatus("success");
        setMessage("Merci, votre inscription est enregistrée.");
        form.reset();
      } else {
        setStatus("error");
        setMessage("Une erreur est survenue. Réessayez dans un instant.");
      }
    } catch {
      setStatus("error");
      setMessage("Connexion impossible. Réessayez dans un instant.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="w-full max-w-lg">
      <label htmlFor="newsletter-email" className="sr-only">
        Adresse e-mail
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="votre@email.fr"
          className="min-h-12 flex-1 rounded-full border-2 border-transparent bg-ivoire px-5 text-encre placeholder:text-encre/60"
        />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button
          type="submit"
          disabled={status === "loading"}
          className="min-h-12 rounded-full bg-terre px-6 font-semibold text-ivoire transition-colors hover:bg-sable hover:text-foret disabled:opacity-60"
        >
          {status === "loading" ? "Envoi en cours" : "S'inscrire"}
        </button>
      </div>
      <p role="status" aria-live="polite" className={`mt-3 min-h-6 text-sm ${status === "error" ? "text-sable" : "text-ivoire"}`}>
        {message}
      </p>
      <p className="mt-1 text-sm text-ivoire/75">
        Désinscription possible à tout moment. Voir la{" "}
        <Link href="/politique-de-confidentialite" className="underline underline-offset-4">
          politique de confidentialité
        </Link>
        .
      </p>
    </form>
  );
}
