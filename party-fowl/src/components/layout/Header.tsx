import Container from "@/components/ui/Container";
import Nav from "./Nav";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white py-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <Container>
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Party Fowl
          </div>
          <Nav />
        </div>
      </Container>
    </header>
  );
}
