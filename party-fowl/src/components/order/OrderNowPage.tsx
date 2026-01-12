import Section from "@/components/ui/Section";

export default function OrderNowPage() {
  return (
    <main className="space-y-10 py-12">
      <Section title="Order Now" subtitle="Quick, easy, and ready to pick up or deliver">
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Choose your favorites, add sides, and let the crew know when to expect you.
        </p>
        <div className="mt-6 flex flex-col gap-3 text-sm">
          <p>Step 1: Pick a location.</p>
          <p>Step 2: Build your order.</p>
          <p>Step 3: Select pickup or delivery.</p>
        </div>
      </Section>
    </main>
  );
}
