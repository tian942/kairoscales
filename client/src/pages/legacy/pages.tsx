/**
 * Former homepage sections, each on its own URL.
 * Copy and styling match the long page these sections used to share.
 */

import { SiteFrame, useBookCall } from "@/site/SiteFrame";
import {
  Advantage,
  Breakdowns,
  Careers,
  FreeKit,
  HowItWorks,
  IdealClient,
  Metrics,
  Mission,
  Services,
  Stuck,
  Vsl,
  WallOfSuccess,
} from "./sections";

function HowItWorksBody() {
  const onCta = useBookCall();
  return (
    <>
      <Vsl />
      <HowItWorks onCta={onCta} />
      <Metrics />
      <Mission onCta={onCta} />
    </>
  );
}

function ServicesBody() {
  const onCta = useBookCall();
  return <Services onCta={onCta} />;
}

function WhyKairoBody() {
  const onCta = useBookCall();
  return (
    <>
      <Advantage onCta={onCta} />
      <Stuck />
      <IdealClient onCta={onCta} />
    </>
  );
}

export function HowItWorksPage() {
  return (
    <SiteFrame title="How It Works | Kairo Marketing">
      <HowItWorksBody />
    </SiteFrame>
  );
}

export function ServicesPage() {
  return (
    <SiteFrame title="Services | Kairo Marketing">
      <ServicesBody />
    </SiteFrame>
  );
}

export function WhyKairoPage() {
  return (
    <SiteFrame title="Why Kairo | Kairo Marketing">
      <WhyKairoBody />
    </SiteFrame>
  );
}

export function ResultsPage() {
  return (
    <SiteFrame title="Results | Kairo Marketing">
      <WallOfSuccess />
    </SiteFrame>
  );
}

export function BreakdownsPage() {
  return (
    <SiteFrame title="Business Breakdowns | Kairo Marketing">
      <Breakdowns />
    </SiteFrame>
  );
}

export function CareersPage() {
  return (
    <SiteFrame title="Careers | Kairo Marketing">
      <Careers />
    </SiteFrame>
  );
}

export function FreeKitPage() {
  return (
    <SiteFrame title="Free Cold Sales Kit | Kairo Marketing">
      <FreeKit />
    </SiteFrame>
  );
}
