"use client";

import { useState } from "react";
import Link from "next/link";
import OfferCountdown from "@/components/OfferCountdown";

const STORAGE_KEY = "mmi-offer-deadline-v1";

export default function BuyBlock() {
  const [expired, setExpired] = useState(false);

  return (
    <div className="card offer-card">
      <p className="subheading">
        <span className="highlight">Como estudiar matemáticas en cualquier curso de la carrera sin volverte loco por el camino</span>
      </p>

      <OfferCountdown
        storageKey={STORAGE_KEY}
        durationMinutes={15}
        onExpireChange={setExpired}
      />

      {!expired && (
        <Link
          href="https://matessindramas.getyesloop.com/f/mates/buy/ELFzEt"
          className="button-primary"
        >
          Comprar ahora la guía por 20 €
        </Link>
      )}
    </div>
  );
}
