"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { services } from "@/lib/site";

/** One service open at a time; its photo wipes in beside it. */
export function Services() {
  const [{ now, before }, setShown] = useState({ now: 0, before: -1 });
  const timer = useRef(0);
  const pick = (i: number) => setShown((s) => (s.now === i ? s : { now: i, before: s.now }));
  const hover = (i: number) => (e: PointerEvent) => {
    if (e.pointerType === "mouse") timer.current = window.setTimeout(() => pick(i), 90);
  };

  return (
    <section className="sec wrap" id="services">
      <div className="svc">
        <div>
          <h2 className="wipe">Six service lines. One team.</h2>
          <ul className="rows">
            {services.map((s, i) => (
              <li key={s.name} className={i === now ? "on" : undefined} onPointerEnter={hover(i)} onPointerLeave={() => clearTimeout(timer.current)}>
                <button type="button" aria-expanded={i === now} aria-controls={`service-${i}`} onClick={() => pick(i)} onFocus={() => pick(i)}>
                  {s.name}
                </button>
                <div className="det" id={`service-${i}`}>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="svcpic">
          {services.map((s, i) => (
            <Image
              key={s.name}
              src={s.photo.src}
              alt={i === now ? s.photo.alt : ""}
              quality={90}
              sizes="(max-width: 900px) 130vw, 60vw"
              className={i === now ? "on" : i === before ? "was" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
