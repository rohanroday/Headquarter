import { Cormorant_Garamond } from "next/font/google";
import { site, teaser } from "@/lib/site";
import { Instagram } from "../Icons";
import { Reveal } from "../Reveal";
import { Countdown, TeaserGate } from "./TeaserClient";

// Serif used only here, matching the Christmas poster and pitch deck.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

/**
 * Invite-only Christmas teaser. Drawn like a wrapped present: gold ribbons cross the burgundy
 * velvet and an HQ wax seal sits where they meet. Always dark wine, in both site themes.
 * It gives hints only (date, seat count, the gift) and never says what the evening is.
 */
export function Teaser() {
  return (
    <TeaserGate endsAt={teaser.endsAt}>
      <section
        id="teaser"
        aria-labelledby="teaser-title"
        className={`${cormorant.variable} teaser relative isolate overflow-hidden text-[#f6efe4]`}
      >
        {/* vertical ribbon, full height */}
        <div aria-hidden="true" className="teaser-ribbon teaser-ribbon-v absolute inset-y-0 z-0" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
          <div className="teaser-text">
            <p className="teaser-label mb-10 flex flex-wrap gap-x-6 gap-y-2 lg:mb-14">
              <span>Headquarter</span>
              <span aria-hidden="true" className="max-sm:hidden">·</span>
              <span>Invite only</span>
            </p>
            <h2 id="teaser-title" className="teaser-serif teaser-foil text-[clamp(3.4rem,11vw,9.5rem)] font-medium leading-[0.88]">
              Something
              <br />
              is being
              <br />
              <em className="font-semibold">wrapped.</em>
            </h2>
            <p className="teaser-serif mt-8 max-w-md text-[clamp(1.35rem,2.4vw,1.85rem)] italic leading-snug text-[#f6efe4]/85">
              One evening. Thirty seats.
              <br />
              Bring one wrapped gift. You won&rsquo;t leave with the same one.
            </p>
          </div>
        </div>

        {/* horizontal ribbon with the seal where the two ribbons cross */}
        <Reveal className="teaser-cross relative z-20 my-14 lg:my-20">
          <div aria-hidden="true" className="teaser-ribbon teaser-ribbon-h" />
          <Seal />
        </Reveal>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
          <div className="teaser-text grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <p className="teaser-serif teaser-foil text-[clamp(4rem,9vw,7rem)] font-medium leading-none">
                <span className="sr-only">19 December</span>
                <span aria-hidden="true">
                  {teaser.dateLabel[0]}
                  <span className="mx-[0.2em] align-[0.3em] text-[0.55em] opacity-70">·</span>
                  {teaser.dateLabel[1]}
                </span>
              </p>
              <ul className="teaser-label mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[#f6efe4]/70">
                <li><b className="text-[#d4af6a]">{teaser.seats}</b> seats</li>
                <li><b className="text-[#d4af6a]">1</b> evening</li>
                <li><b className="text-[#d4af6a]">0</b> spoilers</li>
              </ul>
            </div>

            <div className="md:justify-self-end md:text-right">
              <Countdown startsAt={teaser.startsAt} />
              <p className="teaser-serif mt-6 text-2xl italic text-[#f6efe4]/90">If you&rsquo;re invited, you&rsquo;ll know.</p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="teaser-label mt-4 inline-flex items-center gap-2 whitespace-nowrap text-[#d4af6a] underline-offset-8 transition-colors hover:text-[#f3e2b3] hover:underline"
              >
                <Instagram className="h-4 w-4" />
                {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    </TeaserGate>
  );
}

function Seal() {
  return (
    <div aria-hidden="true" className="teaser-seal absolute top-1/2">
      <svg viewBox="-110 -110 220 220" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="teaser-wax" cx="38%" cy="32%" r="75%">
            <stop offset="0" stopColor="#b0283a" />
            <stop offset=".55" stopColor="#7d1424" />
            <stop offset="1" stopColor="#4a0912" />
          </radialGradient>
          <radialGradient id="teaser-press" cx="50%" cy="50%" r="50%">
            <stop offset=".8" stopColor="#5e0c19" />
            <stop offset="1" stopColor="#8f1d2d" />
          </radialGradient>
        </defs>
        <path
          fill="url(#teaser-wax)"
          d="M-9.5 -105.2Q0.0 -102.9 8.4 -99.1Q16.8 -95.4 25.4 -94.3Q34.0 -93.3 42.0 -90.0Q50.0 -86.6 55.8 -80.1Q61.7 -73.5 67.2 -67.3Q72.7 -61.0 77.5 -54.3Q82.2 -47.5 85.9 -40.0Q89.5 -32.6 95.0 -25.1Q100.5 -17.7 104.3 -8.9Q108.1 0.0 105.3 9.0Q102.5 18.1 98.5 26.2Q94.5 34.4 92.1 43.1Q89.7 51.8 84.5 59.2Q79.3 66.5 71.8 71.6Q64.4 76.7 56.8 80.9Q49.2 85.2 40.7 86.8Q32.2 88.3 24.0 88.9Q15.8 89.5 7.9 93.3Q0.0 97.1 -9.0 99.4Q-17.9 101.6 -26.2 98.1Q-34.4 94.6 -42.2 90.6Q-50.0 86.6 -58.4 83.1Q-66.9 79.7 -73.7 73.6Q-80.5 67.5 -85.7 60.0Q-91.0 52.5 -94.7 44.2Q-98.5 35.8 -97.5 26.4Q-96.4 17.0 -94.2 8.5Q-91.9 0.0 -93.2 -8.3Q-94.5 -16.7 -93.9 -25.3Q-93.4 -34.0 -88.5 -41.1Q-83.5 -48.2 -78.7 -55.1Q-73.9 -62.0 -69.1 -69.3Q-64.2 -76.5 -57.5 -82.3Q-50.8 -88.0 -43.5 -93.8Q-36.2 -99.6 -27.6 -103.5Q-19.0 -107.5 -9.5 -105.2Z"
        />
        <circle r="74" fill="url(#teaser-press)" />
        <circle r="74" fill="none" stroke="#a62a3c" strokeWidth="2" opacity=".7" />
        <circle r="64" fill="none" stroke="#3e0710" strokeWidth="1.5" strokeDasharray="2 5" opacity=".9" />
        <g className="teaser-serif" fontWeight="600" fontSize="70" textAnchor="middle">
          <text x="1.5" y="25.5" fill="#3a0610">HQ</text>
          <text x="0" y="24" fill="#c9465a">HQ</text>
        </g>
        <ellipse cx="-40" cy="-58" rx="26" ry="10" fill="#fff" opacity=".12" transform="rotate(-30 -40 -58)" />
      </svg>
    </div>
  );
}
