/**
 * Shared chrome for the marketing pages: menu, book-a-call popup, footer.
 */

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { LeadPopup } from "@/components/LeadPopup";
import { Footer, GlassNav, useKairoGlass } from "@/components/kg";
import { HOME_HASH_REDIRECTS, NAV_LINKS } from "./links";

const BookCallContext = createContext<() => void>(() => {});

export function useBookCall() {
  return useContext(BookCallContext);
}

export function SiteFrame({ children, title }: { children: ReactNode; title?: string }) {
  const rootRef = useKairoGlass<HTMLDivElement>();
  const [popupOpen, setPopupOpen] = useState(false);
  const openPopup = useCallback(() => setPopupOpen(true), []);
  const closePopup = useCallback(() => setPopupOpen(false), []);

  useEffect(() => {
    if (title) document.title = title;
  }, [title]);

  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    const dest = HOME_HASH_REDIRECTS[id];
    if (dest && path === "/") {
      window.location.replace(dest);
      return;
    }
    if (id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
      else window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <BookCallContext.Provider value={openPopup}>
      <div ref={rootRef} className="kg-page">
        <LeadPopup isOpen={popupOpen} onClose={closePopup} />
        <GlassNav links={NAV_LINKS} ctaLabel="Book a Call" onCta={openPopup} />
        <main>{children}</main>
        <Footer onBook={openPopup} />
      </div>
    </BookCallContext.Provider>
  );
}
