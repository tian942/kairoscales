/**
 * Kairo homepage. New landing copy, with the older long-page sections
 * moved onto their own URLs. Book a Call still opens the email capture
 * that hands off to Calendly.
 */

import { Arrow, Eyebrow } from "@/components/kg";
import { Link } from "wouter";
import {
  BookCalls,
  ChannelDiagram,
  DailyCalling,
  FindProspects,
  GapStrip,
  HandlePile,
  HandoffCard,
  HeroFlow,
} from "@/motion/illustrations";
import { SiteFrame, useBookCall } from "@/site/SiteFrame";
import { CLIP_VIDEOS, FEATURED_VIDEOS, LazyEmbed, YouTubeFacade } from "./legacy/sections";

const HOME_CLIPS = CLIP_VIDEOS.slice(0, 3);

function BookButton({ children, size = "" }: { children: string; size?: string }) {
  const onCta = useBookCall();
  return (
    <button type="button" onClick={onCta} className={`kg-btn ${size}`}>
      {children} <Arrow />
    </button>
  );
}

function HomePage() {
  const sales = FEATURED_VIDEOS[0];
  const ads = FEATURED_VIDEOS[1];

  return (
    <>
      <section id="top" className="kg-hero" aria-labelledby="hero-title">
        <div className="kg-container">
          <div className="km-hero-grid">
            <div className="km-hero-copy">
              <Eyebrow>For established businesses that want more customers</Eyebrow>
              <h1 id="hero-title" className="kg-display km-h1">
                We find your ideal prospects, call them for you, and guarantee consistent set appointments
              </h1>
              <p className="kg-lede">
                We build targeted lists of your ideal customers, deploy trained callers to contact them every day, and book qualified sales calls directly into your calendar.
              </p>
              <ul className="km-stats">
                <li>Up to 10,000 dials per day.</li>
                <li>Target: Avg 1 qualified booked call per 78 dials.</li>
              </ul>
              <div className="kg-btn-row">
                <BookButton size="kg-btn-lg">Book a Call</BookButton>
                <Link href="/how-it-works/" className="kg-btn kg-btn-lg kg-btn-quiet">
                  See How It Works <Arrow />
                </Link>
              </div>
              <p className="km-fine">
                Without hiring callers, building lists or managing an outbound team. We handle the full system.
              </p>
            </div>
            <HeroFlow />
          </div>
        </div>
      </section>

      <GapStrip kind="prospects" />

      <section id="what-you-get" className="kg-section" aria-labelledby="what-title">
        <div className="kg-container">
          <div className="km-section-intro">
            <Eyebrow>Exactly what you get</Eyebrow>
            <h2 id="what-title" className="kg-display km-h2">Here's what we do for you.</h2>
          </div>
          <div className="km-steps">
            <article className="kg-panel km-step">
              <div className="km-step-copy">
                <span className="km-num">01</span>
                <h3>We find your ideal prospects.</h3>
                <p>We identify the businesses most likely to buy your service, find the relevant decision-makers and build a targeted contact list.</p>
              </div>
              <FindProspects />
            </article>
            <article className="kg-panel km-step">
              <div className="km-step-copy">
                <span className="km-num">02</span>
                <h3>We call them every day (up 10,000 dials/ day)</h3>
                <p>Our trained callers contact your prospects, explain what you offer and start conversations with potential customers.</p>
              </div>
              <DailyCalling />
            </article>
            <article className="kg-panel km-step">
              <div className="km-step-copy">
                <span className="km-num">03</span>
                <h3>We book qualified sales calls.</h3>
                <p>When someone is interested and meets your agreed criteria, we book a meeting directly into your calendar.</p>
              </div>
              <BookCalls />
            </article>
            <article className="kg-panel km-step">
              <div className="km-step-copy">
                <span className="km-num">04</span>
                <h3>You take the sales call.</h3>
                <p>Your team handles the meeting, presents your offer and closes the customer.</p>
              </div>
              <HandoffCard />
            </article>
          </div>
          <p className="km-close">We handle the prospecting and appointment setting. You handle the sales.</p>
        </div>
      </section>

      <GapStrip kind="call" />

      <section id="numbers" className="kg-section" aria-labelledby="numbers-title">
        <div className="kg-container">
          <div className="km-section-intro">
            <Eyebrow>The numbers</Eyebrow>
            <h2 id="numbers-title" className="kg-display km-h2">Real outbound activity. Measurable results.</h2>
          </div>
          <div className="km-table-wrap">
            <table className="km-metrics kg-reveal">
              <caption className="sr-only">Outbound delivery</caption>
              <thead>
                <tr>
                  <th scope="col">Metric</th>
                  <th scope="col">Delivery</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Daily dials</th>
                  <td><span className="km-val">Up to 10,000</span></td>
                </tr>
                <tr>
                  <th scope="row">Booking rate</th>
                  <td><span className="km-val">1 booked call per 78 dials</span></td>
                </tr>
                <tr>
                  <th scope="row">Launch time</th>
                  <td><span className="km-val">14 days</span></td>
                </tr>
                <tr>
                  <th scope="row">Callers</th>
                  <td><span className="km-val">Trained and managed by Kairo</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="km-close">We track calls, conversations, bookings and campaign performance so you can see exactly what your investment is producing.</p>
        </div>
      </section>

      <section id="handle" className="kg-section" aria-labelledby="handle-title">
        <div className="kg-container">
          <div className="km-split">
            <div className="km-prose">
              <Eyebrow>What we handle</Eyebrow>
              <h2 id="handle-title" className="kg-display km-h2">You don't need to build an outbound team.</h2>
              <p>We take care of:</p>
              <ul className="kg-ticks">
                <li>Finding and researching your target companies.</li>
                <li>Building targeted prospect lists.</li>
                <li>Finding decision-makers and contact details.</li>
                <li>Recruiting and training callers.</li>
                <li>Writing and refining calling scripts.</li>
                <li>Managing daily calling activity.</li>
                <li>Qualifying interested prospects.</li>
                <li>Booking meetings into your calendar.</li>
                <li>Reporting campaign performance.</li>
              </ul>
              <p>Optional cold email can also be added where it makes sense for your market.</p>
              <p className="km-close">You don't need to hire, train or manage anyone.</p>
              <div><BookButton>Book a Call</BookButton></div>
            </div>
            <HandlePile />
          </div>
        </div>
      </section>

      <GapStrip kind="qualify" />

      <section id="why" className="kg-section" aria-labelledby="why-home-title">
        <div className="kg-container">
          <div className="km-split">
            <div className="km-prose">
              <Eyebrow>Why businesses use Kairo</Eyebrow>
              <h2 id="why-home-title" className="kg-display km-h2">Your sales team should be closing, not cold calling.</h2>
              <p>Your salespeople shouldn't spend their day:</p>
              <ul className="kg-ticks">
                <li>Searching for companies to contact.</li>
                <li>Finding decision-makers.</li>
                <li>Looking up phone numbers.</li>
                <li>Making hundreds of cold calls.</li>
                <li>Chasing people who aren't interested.</li>
              </ul>
              <p>We take that work off their hands.</p>
              <p>Your team gets more opportunities to speak with potential customers while continuing to handle its existing pipeline.</p>
              <p>You don't need to replace your advertising, referrals or current sales process. We add another way to generate sales conversations.</p>
            </div>
            <ChannelDiagram />
          </div>
        </div>
      </section>

      <section id="who" className="kg-section" aria-labelledby="who-title">
        <div className="kg-container" style={{ maxWidth: 860 }}>
          <div className="km-prose">
            <Eyebrow>Who we work with</Eyebrow>
            <h2 id="who-title" className="kg-display km-h2">We work with businesses that can handle more customers.</h2>
            <p>Kairo is best suited to established businesses that:</p>
            <ul className="kg-ticks km-check-once kg-reveal km-visible">
              <li>Have a proven product or service.</li>
              <li>Know exactly who they want to sell to.</li>
              <li>Have the capacity to take on more customers.</li>
              <li>Have a sales process for converting interested prospects.</li>
              <li>Want a consistent source of new sales conversations.</li>
            </ul>
            <p>If you have a good offer but need more potential customers speaking to your sales team, we can help.</p>
          </div>
        </div>
      </section>

      <GapStrip kind="book" />

      <section id="client-results" className="kg-section" aria-labelledby="results-title">
        <div className="kg-container">
          <div className="km-section-intro">
            <Eyebrow>Client results</Eyebrow>
            <h2 id="results-title" className="kg-display km-h2">See what our clients have achieved.</h2>
          </div>
          <div className="km-cases">
            <article className="kg-panel km-case kg-reveal">
              <div className="km-case-top">
                <span className="km-service">Client result</span>
                <span className="kg-label">Case study 1: Revenue growth</span>
              </div>
              <h3 className="km-figure">$42K/month → $105K/month</h3>
              <p>
                How we helped this client install a predictable client acquisition system and create a consistent flow of qualified opportunities.
              </p>
              <div className="kg-proof-media">
                <img src="/images/dashboard.jpg" alt="Revenue dashboard showing growth from $42K per month to $105K per month" />
              </div>
            </article>

            <article className="kg-panel km-case kg-reveal">
              <div className="km-case-top">
                <span className="km-service">Outbound</span>
                <span className="kg-label">Case study 2: Sales growth</span>
              </div>
              <h3 className="km-figure">3x sales in two months.</h3>
              <p>{sales.desc}</p>
              <div className="kg-proof-media kg-ratio-16x9">
                <YouTubeFacade id="BsmUZTVvPpQ" title={sales.label} />
              </div>
            </article>

            <article className="kg-panel km-case kg-reveal">
              <div className="km-case-top">
                <span className="km-service">Advertising</span>
                <span className="kg-label">Case study 3: Advertising performance</span>
              </div>
              <h3 className="km-figure">40% lower cost per qualified customer.</h3>
              <p>40% lower CPQC with our ads.</p>
              <div className="kg-proof-media kg-ratio-16x9">
                <LazyEmbed src={ads.embed} title={ads.label} />
              </div>
            </article>
          </div>

          <div style={{ marginTop: 28 }}>
            <div className="kg-divider"><span>Client clips</span></div>
            <div className="kg-clips">
              {HOME_CLIPS.map((url, i) => (
                <div key={url} className="kg-frame kg-reveal">
                  <div className="kg-frame-inner kg-ratio-9x16">
                    <LazyEmbed src={url} title={`Client clip ${i + 1}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="kg-btn-row" style={{ marginTop: 22 }}>
            <a href="/results/" className="kg-btn">
              View All Case Studies <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section id="guarantee" className="kg-section" aria-labelledby="guarantee-title">
        <div className="kg-container" style={{ maxWidth: 920 }}>
          <div className="kg-panel kg-panel-lime km-guarantee kg-reveal km-visible">
            <svg className="km-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <rect x="1.2" y="1.2" width="97.6" height="97.6" rx="4" pathLength="100" />
            </svg>
            <Eyebrow>Guarantee</Eyebrow>
            <h2 id="guarantee-title" className="kg-display km-h2">We'll keep working until we deliver your first qualified booked call.</h2>
            <p>We aim to launch your campaign within 14 days.</p>
            <p>If we don't deliver agreed upon metrics, then we continue working for free until we do.</p>
            <BookButton size="kg-btn-lg">Book a Call</BookButton>
          </div>
        </div>
      </section>

      <section id="final-cta" className="kg-section" aria-labelledby="final-title">
        <div className="kg-container" style={{ maxWidth: 920 }}>
          <div className="kg-panel km-final">
            <h2 id="final-title" className="kg-display km-h2">Let's put more sales calls on your calendar.</h2>
            <p>Tell us what you sell, who you want to reach and how many new customers you want.</p>
            <p>We'll show you how we'd build your prospect list and run the calls.</p>
            <span className="km-cta-glow kg-reveal km-visible">
              <BookButton size="kg-btn-lg">Book a Call</BookButton>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export default function Home() {
  return (
    <SiteFrame title="Kairo Marketing: We Find Your Ideal Prospects and Book Sales Calls">
      <HomePage />
    </SiteFrame>
  );
}
