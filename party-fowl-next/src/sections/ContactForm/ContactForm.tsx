import ContactFormPanel from "./ContactForm.client";
import ContactMedia from "./ContactMedia";
import ContactTitle from "./ContactTitle.client";

import type { HomeFooter } from "@/content/home.mock";

type ContactSectionProps = {
  data?: HomeFooter;
};

const PRIVACY_LINK_FALLBACK = "/privacy";
const TERMS_LINK_FALLBACK = "/terms";
const contactTitleId = "pf-contact-title";

const findLink = (links: HomeFooter["legalLinks"], label: string) => {
  return links.find((link) => link.label.toLowerCase() === label.toLowerCase())?.href;
};

export default function ContactSection({ data }: ContactSectionProps) {
  if (!data) {
    return null;
  }

  const privacyLink = findLink(data.legalLinks, "privacy") ?? PRIVACY_LINK_FALLBACK;
  const termsLink = findLink(data.legalLinks, "terms") ?? TERMS_LINK_FALLBACK;

  return (
    <section id="contact" aria-labelledby={contactTitleId} className="pf-contact">
      <div className="pf-contact__wrap">
        <div className="pf-contact__layout">
          <ContactMedia />

          <div className="pf-contact__body">
            <p className="pf-contact__eyebrow">Need the party to pop?</p>
            <ContactTitle id={contactTitleId} />
            <p className="pf-contact__lead">
              Planning an event, catering, or a late-night drop? Drop your details below and our crew will reply with
              the next steps.
            </p>
            <ContactFormPanel privacyLink={privacyLink} termsLink={termsLink} />
          </div>
        </div>
      </div>
    </section>
  );
}
