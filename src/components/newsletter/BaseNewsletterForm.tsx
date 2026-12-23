"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type BaseNewsletterFormProps = {
  endpoint: string;
  redirectTo?: string;
  buttonText?: string;
};

export default function BaseNewsletterForm({
  endpoint,
  redirectTo = "/confirma-tu-email",
  buttonText = "Quiero la estrategia",
}: BaseNewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState<boolean | null>(null);

  const router = useRouter();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setSuccess(null);

    if (!acceptedPrivacy) {
      setSuccess(false);
      setMessage("Debes aceptar la política de privacidad.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          acceptedPrivacy,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setSuccess(false);
        setMessage(data.error || "No se pudo completar la suscripción.");
        return;
      }

      setSuccess(true);
      setMessage("Perfecto. Ya estás dentro.");
      setEmail("");
      setAcceptedPrivacy(false);

      router.push(redirectTo);
    } catch {
      setSuccess(false);
      setMessage("Ha ocurrido un error. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="newsletter-form" aria-busy={loading}>
      <label>
        <span className="email-label">Tu email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="email-input"
        />
      </label>

      <label className="consent-row">
        <input
          type="checkbox"
          checked={acceptedPrivacy}
          onChange={(e) => setAcceptedPrivacy(e.target.checked)}
        />
        <span>
          Acepto la <Link href="/legal">política de privacidad</Link>
          <span className="hidden sm:inline">
            {" "}<span className="line-through">aunque no la haya leido</span>
          </span>
        </span>
      </label>

      <button type="submit" disabled={loading} className="button-primary">
        {loading ? "..." : buttonText}
      </button>

      <p className="form-feedback" role={success === false ? "alert" : "status"}>
        {message}
      </p>
    </form>
  );
}
