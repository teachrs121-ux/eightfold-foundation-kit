import { Link } from "@tanstack/react-router";

import { Container } from "@/components/common/Container";
import { navigationItems } from "@/data/navigation";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-deep-forest text-cream">
      <Container className="grid gap-8 py-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:py-12">
        <div className="max-w-md">
          <Link to="/" className="font-display text-3xl font-semibold tracking-wide">
            {SITE_NAME}
          </Link>
          <p className="mt-3 text-sm leading-6 text-cream/75">{SITE_DESCRIPTION}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
          {navigationItems.map((item) => (
            <Link key={item.to} to={item.to} className="text-cream/80 hover:text-cream">
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}