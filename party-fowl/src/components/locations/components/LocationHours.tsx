type LocationHoursProps = {
  hours: string[];
  phone?: string;
};

export default function LocationHours({ hours, phone }: LocationHoursProps) {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">Hours + Contact</p>
      <div className="mt-3 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
        {hours.map((hour) => (
          <p key={hour}>{hour}</p>
        ))}
        {phone && (
          <p>
            Phone: <span className="font-semibold text-zinc-900 dark:text-white">{phone}</span>
          </p>
        )}
      </div>
    </section>
  );
}
