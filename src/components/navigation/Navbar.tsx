import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/common/Container";
import { navigationItems } from "@/data/navigation";
import { SITE_NAME } from "@/lib/constants";

const navLinkClass =
  "rounded px-1 py-2 text-sm text-walnut/80 hover:text-brand-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-forest";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-cream/95 backdrop-blur-sm">
      <Container className="flex min-h-20 items-center justify-between gap-6">
        <Link to="/" className="shrink-0 text-brand-forest" aria-label={`${SITE_NAME} home`}>
          <span className="block font-display text-3xl font-semibold leading-none tracking-wide">
            {SITE_NAME}
          </span>
          <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.2em] text-deep-forest/75">
            Wooden furniture & handicrafts
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-4 xl:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-brand-forest font-semibold" }}
              className={navLinkClass}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-deep-forest hover:bg-soft-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-forest xl:hidden"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </Container>

      <div
        id="mobile-primary-navigation"
        className={`${isMenuOpen ? "block" : "hidden"} border-t border-border bg-cream xl:hidden`}
      >
        <Container className="py-3">
          <nav aria-label="Mobile primary" className="grid">
            {navigationItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-brand-forest font-semibold" }}
                className={navLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </header>
  );
}