"use client";

import { useSyncExternalStore, type ReactNode } from "react";

// Ticks every 30 seconds; the server and the first paint render no time, so nothing mismatches.
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
};
const getNow = () => Math.floor(Date.now() / 30_000) * 30_000;
const getServerNow = () => null;
const useNow = () => useSyncExternalStore(subscribe, getNow, getServerNow);

/** Hides the teaser once the evening is over. */
export function TeaserGate({ endsAt, children }: { endsAt: string; children: ReactNode }) {
  const now = useNow();
  if (now !== null && now > Date.parse(endsAt)) return null;
  return <>{children}</>;
}

export function Countdown({ startsAt }: { startsAt: string }) {
  const now = useNow();
  const ms = now === null ? null : Date.parse(startsAt) - now;
  const parts =
    ms === null || ms <= 0
      ? null
      : [
          { v: Math.floor(ms / 86_400_000), u: "days" },
          { v: Math.floor(ms / 3_600_000) % 24, u: "hrs" },
          { v: Math.floor(ms / 60_000) % 60, u: "min" },
        ];

  return (
    <div className="teaser-label text-[#f6efe4]/70">
      <p>{ms !== null && ms <= 0 ? "Unwrapping now" : "Unwrapping in"}</p>
      <p className="mt-3 flex gap-5 md:justify-end" aria-live="off">
        {(parts ?? [{ v: null, u: "days" }, { v: null, u: "hrs" }, { v: null, u: "min" }]).map((p) => (
          <span key={p.u} className="flex items-baseline gap-1.5">
            <span className="teaser-serif text-5xl font-medium tabular-nums tracking-normal text-[#f3e2b3]">
              {p.v !== null ? String(p.v).padStart(2, "0") : "--"}
            </span>
            {p.u}
          </span>
        ))}
      </p>
    </div>
  );
}
