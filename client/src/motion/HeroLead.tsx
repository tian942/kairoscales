/**
 * Home hero lead: rolling dial count and typewriter lines.
 * Motion matches the talent scout payout roll and typewriter
 * (client/public/kairo-talent-scout/index.html). That page is not imported.
 */

import { useEffect, useRef } from "react";

const AMOUNTS = ["2,000", "4,000", "6,000", "8,000", "10,000"] as const;

const BODY =
  "We build targeted lists of your ideal customers, deploy trained callers to contact them every day, and book qualified sales calls directly into your calendar.";
const STATS = ["Up to 10,000 dials per day.", "Target: Avg 1 qualified booked call per 158 dials."] as const;

const LINES = [BODY, ...STATS];

function Brush() {
  return (
    <svg className="km-roll-stroke" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id="km-hero-brush" x="-6%" y="-25%" width="112%" height="150%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
        <mask id="km-hero-mask">
          <path
            filter="url(#km-hero-brush)"
            fill="#fff"
            d="M2,28 C24,12 48,34 82,18 C118,4 148,30 188,16 C228,2 262,28 304,14 C342,2 370,20 398,16 L396,52 C370,68 332,50 292,62 C248,76 206,54 162,68 C118,82 74,58 36,66 C14,72 2,56 2,28 Z"
          />
        </mask>
      </defs>
      <rect width="400" height="80" fill="#e0fb87" fillOpacity="0.55" mask="url(#km-hero-mask)" />
    </svg>
  );
}

function TypedBlock({ text, className }: { text: string; className: string }) {
  return (
    <div className={`km-type-block ${className}`}>
      <span className="km-type-sizer">{text}</span>
      <span className="km-type-live" aria-hidden="true">
        <span className="km-type-typed" />
        <span className="km-type-caret" />
      </span>
    </div>
  );
}

export function HeroLead() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blocks = Array.from(root.querySelectorAll<HTMLElement>(".km-type-block"));
    let line = 0;
    let index = 0;
    let timer = 0;
    const tick = () => {
      const block = blocks[line];
      if (!block) return;
      block.classList.add("is-typing");
      const text = LINES[line] ?? "";
      const typed = block.querySelector(".km-type-typed");
      if (typed) typed.textContent = text.slice(0, index);
      if (index < text.length) {
        index += 1;
        timer = window.setTimeout(tick, 40);
        return;
      }
      if (line < blocks.length - 1) {
        block.classList.remove("is-typing");
        block.classList.add("is-done");
        line += 1;
        index = 0;
        timer = window.setTimeout(tick, 40);
        return;
      }
      timer = window.setTimeout(() => {
        block.classList.remove("is-typing");
        block.classList.add("is-done");
      }, 700);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div ref={rootRef}>
      <h1
        id="hero-title"
        className="kg-display km-h1"
        aria-label="We find your ideal prospects, call them 10,000 times a day, and guarantee consistent set appointments"
      >
        <span aria-hidden="true">
          We find your ideal prospects, call them{" "}
          <span className="km-roll">
            <span className="km-roll-slot">
              <span className="km-roll-sizer">10,000</span>
              <Brush />
              <span className="km-roll-window">
                <span className="km-roll-track">
                  {AMOUNTS.map((amount) => (
                    <span key={amount}>{amount}</span>
                  ))}
                  <span>2,000</span>
                </span>
              </span>
            </span>
          </span>{" "}
          times a day, and guarantee consistent set appointments
        </span>
      </h1>
      <TypedBlock text={BODY} className="kg-lede" />
      <ul className="km-stats">
        {STATS.map((line) => (
          <li key={line}>
            <TypedBlock text={line} className="km-type-stat" />
          </li>
        ))}
      </ul>
    </div>
  );
}
