import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { NameCard, SecretMission } from "@/components/Evening";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SiteMotion } from "@/components/SiteMotion";
import { evening, eventPath, whatsappLink } from "@/lib/site";

const description = "A Christmas evening of candlelight, carols and cranberry punch, hosted by Headquarter. 22 December 2026, Sikkim.";

export const metadata: Metadata = {
  title: "Very Merry, Very Demure",
  description,
  alternates: { canonical: eventPath },
  openGraph: { type: "website", locale: "en_IN", siteName: "Headquarter", title: "Very Merry, Very Demure", description, url: eventPath },
};

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

// Left %, rise time, head start and size of each soda bubble
const bubbles = [
  [14, 3.1, 3.3, 3], [90, 2.3, 0.9, 3], [69, 4.4, 2.1, 4], [80, 4.1, 2.4, 7], [10, 3.4, 0.8, 7], [64, 3.9, 3.5, 5], [77, 3.1, 3.5, 4], [26, 4, 0.4, 8],
  [46, 3.9, 3.8, 6], [70, 3.7, 1.2, 5], [73, 2.9, 2.6, 7], [43, 3, 1.1, 6], [38, 3.1, 3.3, 6], [28, 3.8, 0.5, 8], [9, 2.7, 3.1, 5], [20, 2.2, 3.1, 5],
  [27, 3.6, 3.6, 4], [58, 3.6, 1.6, 3], [81, 2.4, 2.9, 3], [16, 3.8, 3.1, 7], [52, 2.6, 3.7, 6],
];

export default function EveningPage() {
  return (
    <>
      <Header page="event" />
      <main id="main">
        {/* One table scene behind the title and the six moments; the clock, sky and candles follow the scroll */}
        <div className="night">
          <div className="bed" aria-hidden="true">
            <div className="scene">
              <canvas id="night" />
            </div>
          </div>
          <section className="ehero">
            <div className="wrap full">
              <h1>
                <span className="sr">Very Merry, Very Demure</span>
                <span className="ln" aria-hidden="true">
                  <span>
                    Very <br className="mb" />
                    Merry,
                  </span>
                </span>
                <span className="ln" style={delay(1)} aria-hidden="true">
                  <span>
                    Very <br className="mb" />
                    <span className="script">D</span>emure
                  </span>
                </span>
              </h1>
              <div className="foot fade">
                <p>A Christmas evening of candlelight, carols and cranberry punch.</p>
                <ul className="facts">
                  <li data-when>{evening.dateLabel}</li>
                  <li>3 to 8 PM</li>
                  <li>Sikkim</li>
                  <li>30 invited guests</li>
                </ul>
              </div>
            </div>
          </section>
          <section className="hours">
            <h2 className="wrap">Daylight into candlelight</h2>
            <div className="clock" aria-hidden="true">
              <b>3:00</b>
            </div>
            {evening.moments.map((m) => (
              <article className="moment wrap" data-minutes={m.minutes} key={m.name}>
                <div>
                  <time>{m.time}</time>
                  <h3>{m.name}</h3>
                  <p>{m.text}</p>
                </div>
              </article>
            ))}
          </section>
        </div>

        <section className="sec wrap seat">
          <div>
            <h2 className="rise">Every seat says “we were expecting you”</h2>
            <dl className="rise" style={delay(1)}>
              {evening.table.map((t) => (
                <div key={t.name}>
                  <dt>{t.name}</dt>
                  <dd>{t.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <NameCard />
        </section>

        <section className="wrap">
          <div className="punch">
            <div>
              <h2 className="wipe">Cranberry Soda Punch</h2>
              <p>
                Ruby-red, sparkling and alcohol-free, so every guest, of every age, raises the same glass for every toast. Finish it with ice, frozen
                cranberries, an orange wheel and a sprig of rosemary.
              </p>
            </div>
            {/* Layer heights match the recipe: 15, 60 and 120 ml */}
            <div className="recipe">
              <div className="tumbler" aria-hidden="true">
                <i className="lime" />
                <i className="soda">
                  {bubbles.map(([left, rise, start, size]) => (
                    <em key={`${left}-${rise}`} style={{ left: `${left}%`, "--d": `${rise}s`, "--w": `-${start}s`, "--s": `${size}px` } as CSSProperties} />
                  ))}
                </i>
                <i className="cran" />
              </div>
              <ul>
                <li>
                  <b>15 ml</b> fresh lime juice
                </li>
                <li>
                  <b>60 ml</b> sparkling soda
                </li>
                <li>
                  <b>120 ml</b> chilled cranberry juice
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="sec wrap">
          <div className="games">
            {evening.games.map((g) => (
              <article className="rise" key={g.name}>
                <h3>{g.name}</h3>
                <p>{g.text}</p>
              </article>
            ))}
          </div>
        </section>

        <SecretMission />

        <section className="partner sec" id="partner">
          <div className="wrap">
            <h2>Not a sponsor banner at the back of a hall</h2>
            <div className="ways">
              {evening.partners.map((p, i) => (
                <article className="rise" style={delay(i % 3)} key={p.name}>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
            <div className="end-row">
              <a
                className="btn"
                href={whatsappLink("Hi Headquarter! We'd like to talk about partnering on one of your events.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Partner with us
              </a>
              <p>Guests meet our partners at every moment of the night. Talk to us about being part of a Headquarter event.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <SiteMotion />
    </>
  );
}
