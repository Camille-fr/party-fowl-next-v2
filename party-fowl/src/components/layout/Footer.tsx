import Container from "@/components/ui/Container";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-zinc-900 text-zinc-200">
      <Container>
        <div className="flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Party Fowl. All rights reserved.</p>
          <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">Tailored for Payload</p>
        </div>
      </Container>
    </footer>
  );
}
