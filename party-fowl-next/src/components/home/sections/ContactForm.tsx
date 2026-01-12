import type { HomeContact } from "@/content/home.mock";

type ContactFormProps = {
  contact: HomeContact;
};

export default function ContactForm({ contact }: ContactFormProps) {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-lg dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">Stay in touch</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Drop us a line with questions or partnerships.</p>
      </div>
      <div className="mt-6 space-y-4 text-sm">
        <p>
          Email: <a className="text-fuchsia-500" href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <p>Phone: {contact.phone}</p>
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">Hours</p>
          {contact.hours.map((hour) => (
            <p className="text-sm text-zinc-700 dark:text-zinc-300" key={hour}>
              {hour}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
