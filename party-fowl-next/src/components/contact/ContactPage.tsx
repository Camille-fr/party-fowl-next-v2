import BrandStripCTA from "@/sections/BrandStripCTA";
import ContactTitle from "@/sections/ContactForm/ContactTitle.client";
import { homeData } from "@/content/home.mock";

const CONTACT_TITLE_ID = "contact-page-title";

const formatPhoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export default function ContactPage() {
  const { contact } = homeData.footer;
  const ctaContent = homeData.celebrateCTA;
  const phoneHref = formatPhoneHref(contact.phone);

  return (
    <main className="bg-[#05070d] text-white">
      <section
        className="px-4 py-16 sm:px-6 lg:px-10 xl:px-12"
        aria-labelledby={CONTACT_TITLE_ID}
      >
        <div className="mx-auto flex max-w-[1100px] flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.45em] text-white/60">Contact</p>
          <ContactTitle id={CONTACT_TITLE_ID} />
          <p className="pf-contact__lead max-w-3xl text-lg sm:text-xl text-white/80">
            Tell us the essentials—who you are, the plan, the guest list—and we will respond with a calm,
            confident next step that keeps things moving.
          </p>
          <p className="text-sm text-white/60 max-w-3xl">
            We aim for a same-day reply before 11pm, and we keep it human. If it needs an answer sooner,
            give us a call and we will pick up the line.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[1100px] gap-8 rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">Direct line</p>
            <div className="space-y-1">
              <a
                className="text-2xl font-semibold leading-tight text-white transition-colors hover:text-white/80"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
              <a
                className="text-lg font-medium leading-tight text-white/80 transition-colors hover:text-white/60"
                href={phoneHref}
              >
                {contact.phone}
              </a>
            </div>
            <p className="text-sm text-white/60">
              A real person reads every message. Expect a thoughtful reply and a clear next step within 24 hours.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Locations</p>
              <div className="mt-3 space-y-1 text-base font-medium leading-7 text-white/90">
                {contact.addressLines.map((line) => (
                  <p key={`address-${line}`}>{line}</p>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Hours & availability</p>
              <ul className="mt-3 space-y-1 text-sm font-medium leading-6 text-white/70">
                {contact.hours.map((hour) => (
                  <li key={`hours-${hour}`}>{hour}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-12">
        <BrandStripCTA content={ctaContent} />
      </div>
    </main>
  );
}
