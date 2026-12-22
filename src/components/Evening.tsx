"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { evening } from "@/lib/site";

/** Visitors write their own hand-lettered place card. */
export function NameCard() {
  const [name, setName] = useState("");
  const text = useRef<HTMLSpanElement>(null);

  // Long names shrink to stay on the card
  useEffect(() => {
    const el = text.current;
    if (!el) return;
    const fit = () => {
      const scale = Math.min(1, (el.parentElement!.clientWidth - 90) / el.offsetWidth);
      el.style.transform = `translateY(-14%) scale(${scale})`;
    };
    fit();
    document.fonts.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [name]);

  return (
    <div className="place rise" style={{ "--i": 2 } as React.CSSProperties}>
      <div className="card" aria-hidden="true">
        <span ref={text}>{name.trim() || "You"}</span>
        <svg viewBox="0 0 120 70">
          <g fill="#ff6d29">
            <path d="M58 22C40-4 8 0 8 20s34 22 50 6z" />
            <path d="M62 22c18-26 50-22 50-2s-34 22-50 6z" />
          </g>
          <g fill="#c94a12">
            <path d="M56 26 40 70h16l6-40zM64 26l16 44H64l-6-40z" />
            <rect x="51" y="14" width="18" height="18" rx="6" />
          </g>
        </svg>
      </div>
      <div>
        <label htmlFor="seat-name">Write your name card</label>
        <input id="seat-name" type="text" maxLength={18} placeholder="Your name" autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
    </div>
  );
}

/** A sealed envelope at every seat. Each tap closes it and opens the next mission. */
export function SecretMission() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const next = () => {
    if (timer.current) return;
    if (!open) return setOpen(true);
    setOpen(false);
    const wait = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 620;
    timer.current = window.setTimeout(() => {
      timer.current = 0;
      setIndex((i) => (i + 1) % evening.missions.length);
      setOpen(true);
    }, wait);
  };

  return (
    <section className="wrap mission">
      <button className={open ? "env o" : "env"} type="button" aria-expanded={open} aria-label="Secret mission envelope" aria-describedby={open ? "mission-text" : undefined} onClick={next}>
        <span className="back" />
        <span className="paper" id="mission-text">
          {evening.missions[index]}
        </span>
        <span className="front" />
        <span className="flap" />
        <span className="wax">
          <Image src="/logo.svg" alt="" width={66} height={32} unoptimized />
        </span>
      </button>
      <div>
        <h2 className="rise">A secret mission at every seat</h2>
        <p className="soft rise" style={{ "--i": 1 } as React.CSSProperties}>
          Under each name card is a sealed Christmas mission, opened at dinner. It breaks the ice between strangers and keeps the whole table laughing.
        </p>
        <button className="btn line" type="button" onClick={next}>
          {open || index > 0 ? "Open another" : "Break the seal"}
        </button>
        <p className="sr" role="status">
          {open ? evening.missions[index] : ""}
        </p>
      </div>
    </section>
  );
}
