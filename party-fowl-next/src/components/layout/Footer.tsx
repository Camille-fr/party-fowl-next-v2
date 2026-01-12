import Image from "next/image";
import Link from "next/link";

import NewsletterFormClient from "@/components/footer/NewsletterForm.client";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

const FOOTER_TEXT = "NASHVILLE HOT CHICKEN. BOOZY SLUSHIES. ZERO CHILL.";

const footerSections = [
  {
    title: "Menu",
    links: [
      "Brunch",
      "For the Table",
      "Soups & Salads",
      "Nashville Hot Chicken",
      "Not Hot Chicken & Handhelds",
      "Sides",
      "Tasty Treats",
    ].map((label) => ({ label, href: routes.menu })),
  },
  {
    title: "Explore",
    links: [
      { label: "Locations", href: routes.locations },
      { label: "Order Online", href: routes.orderNow },
      { label: "Catering & Events", href: routes.catering },
      { label: "Rewards", href: routes.rewards },
      { label: "Gift Cards", href: routes.orderNow },
    ],
    note: "Need help? Hit the crew anytime.",
  },
] as const;

const legalLinks = [
  { label: "Privacy", href: routes.privacy },
  { label: "Terms", href: routes.terms },
  { label: "Accessibility", href: routes.accessibility },
] as const;

type FooterSection = (typeof footerSections)[number];

type FooterSectionColumnProps = {
  section: FooterSection;
  className?: string;
};

function FooterSectionColumn({ section, className }: FooterSectionColumnProps) {
  return (
    <div className={cn("footer-links-col", className)}>
      <h4 className="footer-title">{section.title}</h4>
      <ul className="footer-list">
        {section.links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      {section.note && <p className="footer-note">{section.note}</p>}
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  const marqueeGroups = Array.from({ length: 2 }, (_, groupIndex) => (
    <div
      key={`marquee-group-${groupIndex}`}
      className="marquee-group"
      aria-hidden={groupIndex > 0}
    >
      {Array.from({ length: 4 }, (_, spanIndex) => (
        <span key={`marquee-${groupIndex}-${spanIndex}`}>{FOOTER_TEXT}</span>
      ))}
    </div>
  ));

  return (
    <footer aria-label="Party Fowl footer" className="pf-footer">
      <div className="footer-marquee" aria-hidden="true">
        <div className="marquee-track" aria-hidden="true">
          {marqueeGroups}
        </div>
      </div>

      <div className="footer-inner">
        <div className="footer-grid">
          <div className="space-y-5">
            <Link href={routes.home} className="footer-logo" aria-label="Party Fowl home">
              <Image
                src="/assets/legacy/footer/img/logo.png"
                alt="Party Fowl"
                width={160}
                height={52}
                priority
                className="h-[52px] w-auto"
              />
              <span className="logo-badge" aria-hidden="true">Est. 2014</span>
            </Link>
            <p className="brand-copy">
              Legendary Nashville Hot Chicken, boozy slushies, and zero chill. Party Fowl is where
              groups come to eat, drink, and push their limits together.
            </p>
            <div className="socials" aria-label="Social links">
              <a
                className="social-btn"
                href="https://www.instagram.com/partyfowl/"
                aria-label="Instagram"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="5" y="5" width="14" height="14" rx="4" />
                  <circle cx="12" cy="12" r="3.2" />
                  <circle cx="16.6" cy="7.4" r="0.9" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                className="social-btn social-btn--hot"
                href="https://www.facebook.com/partyfowl/"
                aria-label="Facebook"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 9h3V6h-3c-2 0-3 1-3 3v3H8v3h3v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1z" />
                </svg>
              </a>
              <a
                className="social-btn"
                href="https://x.com/partyfowl"
                aria-label="X"
                rel="noopener noreferrer"
                target="_blank"
              >
                <Image
                  src="/assets/legacy/footer/img/x.png"
                  alt=""
                  width={28}
                  height={28}
                  aria-hidden="true"
                  className="social-icon"
                />
              </a>
            </div>
          </div>

          {footerSections.map((section) => (
            <FooterSectionColumn
              key={`desktop-${section.title}`}
              section={section}
              className="footer-desktop-column"
            />
          ))}

          <div className="space-y-3">
            <h4 className="footer-title">Stay in the flock</h4>
            <NewsletterFormClient
              ariaLabel="Stay in the flock"
              placeholder="Enter your email"
              buttonLabel="Get Updates"
            />
            <p className="footer-note">By joining, you agree to receive Party Fowl updates.</p>
          </div>

          <div className="footer-links-pair" aria-label="Footer links">
            {footerSections.map((section) => (
              <FooterSectionColumn key={`mobile-${section.title}`} section={section} />
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Party Fowl. All Rights Reserved.</span>
          <ul>
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
