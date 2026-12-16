/**
 * Process illustrations for the homepage.
 * CSS does the motion. This file only marks up the reusable pieces:
 * prospect cards, a calling card, qualification ticks, a calendar, a toast.
 * Example names are placeholders, not clients.
 */

import { memo, useEffect, useRef, type ReactNode, type RefObject } from "react";

function usePlayOnView<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle("km-play", entry.isIntersecting),
      { threshold: 0.3, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Wave() {
  return (
    <span className="km-wave" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} style={{ ["--i" as string]: String(i) }} />
      ))}
    </span>
  );
}

function ProspectCard({ name, role, className = "" }: { name: string; role: string; className?: string }) {
  return (
    <article className={`km-pcard ${className}`}>
      <span className="km-avatar" aria-hidden="true">{name.replace("Example ", "E").slice(0, 1)}</span>
      <span className="km-pcard-copy">
        <strong>{name}</strong>
        <em>{role}</em>
      </span>
    </article>
  );
}

function CallingCard({ compact = false }: { compact?: boolean }) {
  return (
    <article className={`km-call ${compact ? "is-compact" : ""}`}>
      <div className="km-call-top">
        <span className="km-avatar" aria-hidden="true">E</span>
        <span>
          <strong>Example prospect</strong>
          <em>Founder</em>
        </span>
        <span className="km-call-status">
          <span className="km-status-dial">Dialling</span>
          <span className="km-status-live">Connected</span>
        </span>
      </div>
      <Wave />
    </article>
  );
}

function Checks() {
  return (
    <ul className="km-checks">
      <li>Decision-maker</li>
      <li>Fits the offer</li>
      <li>Wants a meeting</li>
    </ul>
  );
}

function Calendar({ day = false }: { day?: boolean }) {
  if (day) {
    return (
      <div className="km-cal km-cal-day">
        <div className="km-cal-head"><span>Wed</span></div>
        <div className="km-day-col">
          <span className="km-hour">9:00</span>
          <span className="km-slot"><i>10:30</i></span>
          <span className="km-hour">11:00</span>
        </div>
      </div>
    );
  }
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div className="km-cal km-cal-week">
      <div className="km-cal-head">
        {days.map((d) => <span key={d}>{d}</span>)}
      </div>
      <div className="km-cal-grid">
        {days.map((d) => (
          <span key={d} className={d === "Wed" ? "km-slot" : "km-empty"}>
            {d === "Wed" ? <i>10:30</i> : null}
          </span>
        ))}
      </div>
    </div>
  );
}

function Toast({ children }: { children: ReactNode }) {
  return <p className="km-toast">{children}</p>;
}

function StagePills() {
  return (
    <ol className="km-stage-pills">
      <li>Prospect identified</li>
      <li>Caller connected</li>
      <li>Qualified</li>
      <li>Meeting booked</li>
    </ol>
  );
}

export const HeroFlow = memo(function HeroFlow() {
  const ref = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className="km-illus km-panel km-hero-flow">
      <p className="km-kicker">Illustrative workflow</p>
      <StagePills />

      <div className="km-desk" aria-hidden="true">
        <div className="km-prow">
          <ProspectCard name="Example Co" role="Owner" className="km-pcard-a" />
          <ProspectCard name="Example Dental" role="Director" className="km-pcard-b" />
          <ProspectCard name="Example prospect" role="Founder" className="km-pcard-c" />
        </div>
        <div className="km-hero-mid">
          <CallingCard />
          <Checks />
        </div>
        <Calendar />
        <Toast>Qualified meeting booked</Toast>
      </div>

      <div className="km-mob" aria-hidden="true">
        <div className="km-mstage km-mstage-1">
          <ProspectCard name="Example Co" role="Owner" />
          <ProspectCard name="Example Dental" role="Director" />
          <ProspectCard name="Example prospect" role="Founder" />
        </div>
        <div className="km-mstage km-mstage-2">
          <CallingCard compact />
        </div>
        <div className="km-mstage km-mstage-3">
          <Checks />
        </div>
        <div className="km-mstage km-mstage-4">
          <Calendar day />
          <Toast>Qualified meeting booked</Toast>
        </div>
      </div>
    </div>
  );
});

export const FindProspects = memo(function FindProspects() {
  const ref = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className="km-illus km-panel km-find" aria-hidden="true">
      <div className="km-chips">
        <span>Industry</span>
        <span className="is-on">Home services</span>
        <span className="is-on">Owner</span>
      </div>
      <div className="km-plist">
        <ProspectCard name="Example Co" role="Owner" className="km-row-1" />
        <ProspectCard name="Example Dental" role="Director" className="km-row-2" />
        <ProspectCard name="Example prospect" role="Founder" className="km-row-3" />
      </div>
    </div>
  );
});

export const DailyCalling = memo(function DailyCalling() {
  const ref = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className="km-illus km-panel km-daily" aria-hidden="true">
      <CallingCard />
    </div>
  );
});

export const BookCalls = memo(function BookCalls() {
  const ref = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className="km-illus km-panel km-book" aria-hidden="true">
      <Checks />
      <Calendar />
      <Calendar day />
    </div>
  );
});

export const HandoffCard = memo(function HandoffCard() {
  const ref = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className="km-illus km-panel km-handoff" aria-hidden="true">
      <article className="km-handoff-card">
        <span className="km-kicker">Ready for your team</span>
        <strong className="km-hand-name">Example prospect</strong>
        <span className="km-hand-time">Tue · 10:30</span>
        <ul className="km-checks">
          <li>Decision-maker</li>
          <li>Wants the offer</li>
        </ul>
      </article>
    </div>
  );
});

const HANDLE_CHIPS = [
  ["Lists", "-18px", "-36px"],
  ["Research", "22px", "-28px"],
  ["Scripts", "-28px", "8px"],
  ["Callers", "26px", "6px"],
  ["Qualification", "-12px", "32px"],
  ["Reporting", "16px", "30px"],
] as const;

export const HandlePile = memo(function HandlePile() {
  const ref = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className="km-illus km-panel km-handle" aria-hidden="true">
      <div className="km-handle-chips">
        {HANDLE_CHIPS.map(([label, x, y]) => (
          <span key={label} className="km-hchip" style={{ ["--x" as string]: x, ["--y" as string]: y }}>{label}</span>
        ))}
      </div>
      <article className="km-handle-card">
        <strong>Kairo: prospecting + appointment setting</strong>
        <span>Your team: sales calls + closing</span>
      </article>
    </div>
  );
});

export const ChannelDiagram = memo(function ChannelDiagram() {
  const ref = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className="km-illus km-panel km-why" aria-hidden="true">
      <div className="km-src-col">
        <div className="km-src km-src-ad">Advertising</div>
        <div className="km-src km-src-ref">Referrals</div>
        <div className="km-src km-src-kai">Kairo outbound</div>
      </div>
      <div className="km-rail"><span className="km-pulse" /></div>
      <div className="km-why-team">Your sales team</div>
    </div>
  );
});

export const GapStrip = memo(function GapStrip({ kind }: { kind: "prospects" | "call" | "qualify" | "book" }) {
  const ref = usePlayOnView<HTMLDivElement>();
  return (
    <div ref={ref} className={`km-gap kg-section-tight km-gap-${kind}`}>
      <div className="km-gap-row" aria-hidden="true">
        {kind === "prospects" && (
          <>
            <ProspectCard name="Example Co" role="Owner" className="km-row-1" />
            <ProspectCard name="Example Dental" role="Director" className="km-row-2" />
            <ProspectCard name="Example prospect" role="Founder" className="km-row-3" />
          </>
        )}
        {kind === "call" && <CallingCard compact />}
        {kind === "qualify" && <Checks />}
        {kind === "book" && <Calendar day />}
      </div>
    </div>
  );
});
