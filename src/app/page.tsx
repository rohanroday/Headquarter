import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PeaksChart } from "@/components/PeaksChart";
import { Services } from "@/components/Services";
import { SiteMotion } from "@/components/SiteMotion";
import { Snow } from "@/components/Snow";
import { clients, evening, eventPath, events, niches, site, states, whyUs } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: `+${site.phoneRaw}`,
  areaServed: "Northeast India",
  address: { "@type": "PostalAddress", addressLocality: "Gangtok", addressRegion: "Sikkim", addressCountry: "IN" },
  sameAs: [site.instagram],
};

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Home() {
  return (
    <>
      <Header page="home" />
      <main id="main">
        {/* The ember scene sits behind the hero and the numbers: ribbons become a ridgeline on scroll */}
        <div className="ascent">
          <div className="bed" aria-hidden="true">
            <div className="scene">
              <canvas id="ember" />
            </div>
          </div>
          <Snow className="snowfall" density={1.7} size={2.8} />
          <section className="hero wrap">
            <h1>
              <span className="sr">Built different. From here.</span>
              <span className="ln" aria-hidden="true">
                <span>
                  Built <br className="mb" />
                  diff<span className="script">E</span>rent.
                </span>
              </span>
              <span className="ln" style={delay(1)} aria-hidden="true">
                <span>From here.</span>
              </span>
            </h1>
            <div className="foot fade">
              <p>A full-service media house from Gangtok, for Sikkim and the Northeast.</p>
              <div className="cta">
                <a className="btn" href="#contact">
                  Start a project
                </a>
                <a className="btn line" href="#work">
                  See our work
                </a>
              </div>
            </div>
          </section>
          <section className="numbers wrap">
            <div className="intro">
              <h2 className="rise">Built inside the region it serves</h2>
              <p className="rise" style={delay(1)}>
                We know the audiences here, the platforms they actually use, the creators who move them, and what it takes to produce content and events on
                this ground.
              </p>
            </div>
            <div className="mosaic">
              <div className="cell unf v1" data-count="30" data-suffix="+">
                <b>30+</b>
                <span>regional creators in our network</span>
              </div>
              <div className="cell glass unf v2" style={delay(1)} aria-hidden="true">
                <i />
              </div>
              <div className="cell unf v3" style={delay(2)}>
                <b>6</b>
                <span>service lines under one roof</span>
              </div>
              <div className="cell unf v4">
                <b>8</b>
                <span>Northeast states, one home base in Gangtok</span>
              </div>
              <div className="cell glass unf v5" style={delay(1)} aria-hidden="true">
                <i className="b" />
              </div>
              <div className="cell unf v6" style={delay(2)}>
                <b>1</b>
                <span>accountable team, from first idea to final report</span>
              </div>
              <div className="cell sun unf v7">
                <b>7</b>
                <span>campaigns for brands, festivals and institutions</span>
              </div>
              <div className="cell go unf v8" style={delay(1)}>
                <a className="btn line" href="#contact">
                  Start a project
                </a>
              </div>
              <div className="cell glass unf v9" style={delay(2)} aria-hidden="true">
                <i className="c" />
              </div>
            </div>
          </section>
        </div>

        <Services />

        <section id="work" aria-labelledby="work-title">
          <h2 className="sr" id="work-title">
            Work
          </h2>
          <div className="work">
            <div className="stick">
              <div className="track">
                {events.map((e, i) => (
                  <article className={`ev e${i}`} key={e.name}>
                    <div className={e.lead.length > 1 ? "a three" : "a"}>
                      {e.lead.map((p) => (
                        <figure key={p.alt}>
                          <Image src={p.src} alt={p.alt} quality={90} sizes={e.lead.length > 1 ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 170vw, 106vw"} placeholder="blur" />
                        </figure>
                      ))}
                    </div>
                    <h3>{e.name}</h3>
                    <div className="info">
                      <div className="side">
                        {e.side.map((p) => (
                          <figure key={p.alt}>
                            <Image src={p.src} alt={p.alt} quality={90} sizes="(max-width: 900px) 46vw, 260px" />
                          </figure>
                        ))}
                      </div>
                      <p className="say">{e.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
          <div className="wrap clients">
            <h3 className="rise">Campaigns we’ve also delivered for</h3>
            <ul>
              {clients.map((c, i) => (
                <li className="rise" style={delay(i)} key={c.name}>
                  <span>{c.sector}</span>
                  <b>{c.name}</b>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="creators" id="creators">
          <div className="wrap cgrid">
            <h2 className="rise">
              30+ creators, <span className="keep">in-house</span> and ready
            </h2>
            <div className="rise" style={delay(1)}>
              <p>They come from Sikkim, the wider Northeast, Siliguri and North Bengal. Our own team finds, vets and manages every one.</p>
              <p className="soft">
                We shortlist by engagement and audience fit, not just follower count, for anything from a quick story to a fully produced reel.
              </p>
            </div>
          </div>
          {/* Each lane holds two identical halves and slides by exactly one, so the loop has no seam */}
          <div className="lanes">
            {niches.map((lane, i) => (
              <div className={i ? "drift r" : "drift"} key={lane[0].name}>
                {[false, true].map((copy) => (
                  <div className="half" key={String(copy)} aria-hidden={copy || undefined}>
                    {lane.map((n) => (
                      <span className="niche" key={n.name}>
                        {n.name}
                        <Image src={n.photo} alt="" style={{ objectPosition: n.focus }} quality={90} sizes="(max-width: 900px) 40vw, 26vw" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="sec why">
          <div className="wrap">
            <div className="whyg">
              <div>
                <h2 className="wipe">Why the Northeast</h2>
                <p className="rise">
                  Sikkim has the highest GDP per person of any Indian state. A small population with outsized spending power, and creators it already listens to.
                </p>
              </div>
              <PeaksChart />
            </div>
            <div className="fifty">
              <h3 className="rise">Close to 50 million people across eight states</h3>
              <ul className="rise" style={delay(1)}>
                {states.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="wrap us">
          <h2 className="sr">Why work with us</h2>
          <p className="kindle">
            {whyUs.split(" ").map((w, i) => (
              <span key={i} className={i < 2 ? "key" : undefined}>
                {w}{" "}
              </span>
            ))}
          </p>
        </section>

        <section className="xmas" aria-labelledby="evening-title">
          <canvas id="feature" aria-hidden="true" />
          <div className="wrap">
            <h2 id="evening-title">Very Merry, Very Demure</h2>
            <div>
              <p>
                Our own Christmas evening. <span data-when>{evening.dateLabel}</span>, one long table, thirty guests, five hours from daylight into candlelight.
              </p>
              <Link className="btn" href={eventPath}>
                See the evening
              </Link>
            </div>
          </div>
        </section>

        <section className="sec wrap contact" id="contact">
          <div>
            <h2 className="rise">Let’s tell your story</h2>
            <dl className="rise" style={delay(1)}>
              <div>
                <dt>{site.contact}</dt>
                <dd>
                  <a href={`tel:+${site.phoneRaw}`}>{site.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                    {site.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </section>
      </main>
      <Footer />
      <SiteMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
