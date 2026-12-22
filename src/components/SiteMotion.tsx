"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setLenis } from "@/lib/lenis";
import { evening, eventPath } from "@/lib/site";
import { Ember } from "@/lib/scenes/ember";

type Table = ReturnType<typeof import("@/lib/scenes/table").TableScene>;

const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * All scroll-driven motion for a page: the ember and candle scenes, entrances, the sideways work
 * panels, the creator lanes, the event clock and the closing wordmark, on top of Lenis smooth scrolling. Every page still reads as finished without it.
 */
export function SiteMotion() {
  useEffect(() => {
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const wide = matchMedia("(min-width: 901px)");
    const off = new AbortController();
    const { signal } = off;
    const observers: IntersectionObserver[] = [];
    const timers: number[] = [];
    const scenes: { stop(): void }[] = [];
    const root = document.documentElement;

    // Opening: lines rise once the fonts are in
    root.classList.remove("go");
    const go = () => !signal.aborted && root.classList.add("go");
    document.fonts.ready.then(() => requestAnimationFrame(go));
    timers.push(window.setTimeout(go, 1500));

    // Entrances
    const watch = (cb: IntersectionObserverCallback, options?: IntersectionObserverInit) => {
      const io = new IntersectionObserver(cb, options);
      observers.push(io);
      return io;
    };
    const count = (el: HTMLElement) => {
      const b = $("b", el);
      if (still || !b) return;
      const n = Number(el.dataset.count);
      const start = performance.now();
      const step = (t: number) => {
        const p = clamp((t - start) / 1100);
        b.textContent = `${Math.round(n * (1 - Math.pow(1 - p, 4)))}${el.dataset.suffix ?? ""}`;
        if (p < 1 && !signal.aborted) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const reveal = watch(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          reveal.unobserve(el);
          el.classList.add("in");
          if (el.dataset.count) count(el);
        }),
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );
    $$(".rise,.unf,.peaks,.recipe").forEach((el) => reveal.observe(el));
    // A fully clipped heading never counts as visible, so its container is watched instead.
    // On phones the Services column has no box of its own; then it's the section.
    $$(".wipe").forEach((w) => {
      const parent = w.parentElement!;
      const box = getComputedStyle(parent).display === "contents" ? w.closest("section")! : parent;
      const io = watch(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            w.classList.add("in");
            io.disconnect();
          }
        },
        { rootMargin: "0px 0px -22% 0px" },
      );
      io.observe(box);
    });

    // Glass tiles catch the light as the pointer moves
    if (!still && fine) {
      $(".mosaic")?.addEventListener(
        "pointermove",
        (e) =>
          $$(".glass").forEach((g) => {
            const r = g.getBoundingClientRect();
            const x = (e.clientX - r.left - r.width / 2) / innerWidth;
            const y = (e.clientY - r.top - r.height / 2) / innerHeight;
            (g.firstElementChild as HTMLElement).style.transform = `translate(${x * 16}%,${y * 16}%) rotate(${x * 14}deg)`;
          }),
        { signal, passive: true },
      );
    }

    // On the day, the site says so
    const now = Date.now();
    if (now >= Date.parse(evening.day) && now < Date.parse(evening.endsAt)) {
      const label = now >= Date.parse(evening.startsAt) ? "Happening right now" : `Today, ${evening.dateLabel}`;
      $$("[data-when]").forEach((el) => (el.textContent = label));
      $(`.links a[href="${eventPath}"]`)?.classList.add("live");
    }

    // The closing wordmark always fills the page width exactly
    const mark = $(".mark span");
    const fitMark = () => {
      if (!mark) return;
      mark.style.fontSize = "";
      mark.style.fontSize = `${(mark.parentElement!.clientWidth / mark.offsetWidth) * 1.003}em`;
    };
    fitMark();
    document.fonts.ready.then(fitMark);
    addEventListener("resize", fitMark, { signal });

    // Scenes
    const scene = (id: string) => {
      const canvas = $<HTMLCanvasElement>(id);
      if (!canvas) return null;
      const s = Ember(canvas, { still });
      scenes.push(s);
      return s;
    };
    const ember = scene("#ember");
    const dusk = scene("#dusk");
    const end = $(".end");
    let night: Table | null = null;
    const nightCanvas = $<HTMLCanvasElement>("#night");
    const featureCanvas = $<HTMLCanvasElement>("#feature");
    if (nightCanvas || featureCanvas) {
      import("@/lib/scenes/table").then(({ TableScene }) => {
        if (signal.aborted) return;
        if (featureCanvas) {
          const feature = TableScene(featureCanvas, { still, lit: still ? 1 : 0, horizon: 0.36 });
          scenes.push(feature);
          if (!still) watch(([e]) => e.isIntersecting && feature.set({ lit: 1 }), { threshold: 0.35 }).observe($(".xmas")!);
        }
        if (nightCanvas) {
          const table = TableScene(nightCanvas, { still, lit: still ? 1 : 0, cam: 0, horizon: 0.38 });
          scenes.push(table);
          timers.push(
            window.setTimeout(() => {
              night = table;
              frame();
            }, 350),
          );
        }
      });
    }

    const top = $(".top");
    const work = $(".work");
    const track = $(".track");
    const panels = $$(".ev").map((p) => $$(".a img", p));
    const kindle = $(".kindle");
    const words = kindle ? $$("span", kindle) : [];
    const hours = $(".hours");
    const clock = $(".clock");
    const moments = $$(".moment");
    const spots = $$<HTMLAnchorElement>('.links a[data-spot]').map((a) => [a, document.getElementById(a.dataset.spot!)] as const);
    if (still) words.forEach((w) => w.classList.add("lit"));
    const clockText = (v: number) => {
      const m = Math.round(v);
      return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
    };

    let last = scrollY;
    function frame() {
      const y = scrollY;
      const vh = innerHeight;
      // The header hides going down and returns going up
      if (top && Math.abs(y - last) > 6) {
        top.classList.toggle("away", y > last && y > vh * 0.6 && !top.classList.contains("open"));
        last = y;
      }
      let here: HTMLAnchorElement | null = null;
      for (const [a, el] of spots) if (el && el.getBoundingClientRect().top < vh * 0.45) here = a;
      for (const [a, el] of spots) {
        if (!el) continue;
        if (a === here) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      }
      if (still) return;

      ember?.set(clamp(y / (vh * 0.95)));
      if (end && dusk) {
        const r = end.getBoundingClientRect();
        if (r.top < vh) dusk.set(0.12 + 0.88 * clamp((vh - r.top) / r.height));
      }
      if (work && track) {
        if (wide.matches) {
          const r = work.getBoundingClientRect();
          const p = clamp(-r.top / (r.height - vh)) * (panels.length - 1);
          track.style.transform = `translate3d(${-p * innerWidth}px,0,0)`;
          // each photo drifts a little slower than its panel
          panels.forEach((ims, i) => ims.forEach((im) => (im.style.transform = `translate3d(${Math.max(-1, Math.min(1, p - i)) * 2.6}%,0,0)`)));
        } else {
          track.style.transform = "";
          panels.flat().forEach((im) => (im.style.transform = ""));
        }
      }
      if (kindle) {
        const r = kindle.getBoundingClientRect();
        const n = clamp((vh * 0.86 - r.top) / (r.height + vh * 0.3)) * words.length;
        words.forEach((w, i) => w.classList.toggle("lit", i < n));
      }
      if (night && hours && clock && moments.length) {
        if (hours.getBoundingClientRect().top > vh * 0.55) night.set({ lit: 1, day: 0, cam: 0 });
        else {
          // Scrolling between two cards maps to the printed hours, so the clock always matches the card on screen
          const mid = vh * 0.768;
          let m = Number(moments[0].dataset.minutes);
          let prev: { at: number; m: number } | null = null;
          for (const el of moments) {
            const r = el.getBoundingClientRect();
            const at = r.top + r.height * 0.75;
            const own = Number(el.dataset.minutes);
            if (at <= mid) {
              m = own;
              prev = { at, m };
            } else {
              if (prev) m = prev.m + (own - prev.m) * clamp((mid - prev.at) / (at - prev.at));
              break;
            }
          }
          const u = (m - 180) / 240;
          night.set({ day: 1 - clamp(u / 0.72), lit: clamp((u - 0.1) / 0.68), cam: u });
          const near = moments.find((el) => Math.abs(Number(el.dataset.minutes) - m) < 2.5);
          $("b", clock)!.textContent = clockText(near ? Number(near.dataset.minutes) : m);
        }
        clock.classList.toggle(
          "on",
          moments[0].getBoundingClientRect().top < vh * 0.55 && moments[moments.length - 1].getBoundingClientRect().bottom > vh * 0.45,
        );
      }
    }

    let queued = false;
    const ask = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (!signal.aborted) frame();
      });
    };
    addEventListener("resize", ask, { signal });

    let lenis: Lenis | null = null;
    if (still) addEventListener("scroll", ask, { passive: true, signal });
    else {
      lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
      setLenis(lenis);
      // The lanes always move; scrolling pushes them along faster for a moment
      const lanes = $$(".drift").flatMap((l) => l.getAnimations());
      let rate = 1;
      lenis.on("scroll", ({ velocity }: Lenis) => {
        rate += (1 + Math.min(Math.abs(velocity) * 0.09, 3.5) - rate) * 0.2;
        lanes.forEach((a) => a.updatePlaybackRate(rate));
        frame();
      });
      document.addEventListener(
        "click",
        (e) => {
          const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
          const target = a && document.getElementById(a.hash.slice(1));
          if (!a || !target || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
          e.preventDefault();
          history.pushState(history.state, "", a.hash);
          // next frame, so the phone menu has closed and released the page
          requestAnimationFrame(() => lenis?.scrollTo(target.id === "main" ? 0 : target, { duration: 1.4, force: true }));
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        },
        { signal },
      );
    }
    frame();

    return () => {
      off.abort();
      observers.forEach((o) => o.disconnect());
      timers.forEach(clearTimeout);
      scenes.forEach((s) => s.stop());
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
