"use client";

import { useEffect, useMemo, useState } from "react";

type OfferCountdownProps = {
  storageKey: string;
  durationMinutes?: number;
  onExpireChange?: (expired: boolean) => void;
};

export default function OfferCountdown({
  storageKey,
  durationMinutes = 15,
  onExpireChange, // 👈 AÑADE ESTO
}: OfferCountdownProps) {
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState<number>(Date.now());

  useEffect(() => {
    const saved =
      typeof window !== "undefined" ? localStorage.getItem(storageKey) : null;

    if (saved) {
      setDeadline(Number(saved));
      return;
    }

    const expiresAt = Date.now() + durationMinutes * 60 * 1000;
    localStorage.setItem(storageKey, String(expiresAt));
    setDeadline(expiresAt);
  }, [storageKey, durationMinutes]);

  useEffect(() => {
    if (!deadline) return;

    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(interval);
  }, [deadline]);

  const remainingMs = useMemo(() => {
    if (!deadline) return durationMinutes * 60 * 1000;
    return Math.max(deadline - now, 0);
  }, [deadline, now, durationMinutes]);

  const expired = remainingMs <= 0;

  useEffect(() => {
    onExpireChange?.(expired);
  }, [expired, onExpireChange]);

  const mins = String(Math.floor(remainingMs / 1000 / 60)).padStart(2, "0");
  const secs = String(Math.floor((remainingMs / 1000) % 60)).padStart(2, "0");

  if (!deadline) return null;

  if (expired) {
    return (
      <div className="flow">
        <p>
          Esta oferta ya ha caducado.
        </p>
        <p>
          Ya no puedes comprar este producto.
        </p>
      </div>
    );
  }

  return (
    <div className="countdown">
      <div className="countdown-part">
        <span>{mins}</span>
        <span className="countdown-label">mins</span>
      </div>
      <span aria-hidden="true">:</span>
      <div className="countdown-part">
        <span>{secs}</span>
        <span className="countdown-label">seg</span>
      </div>
    </div>
  );
}
