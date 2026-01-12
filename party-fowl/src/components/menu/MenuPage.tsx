import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { MenuData } from "@/content/menu.mock";
import MenuCategoryNav from "./components/MenuCategoryNav";
import MenuGrid from "./components/MenuGrid";

type MenuPageProps = {
  data: MenuData;
};

export default function MenuPage({ data }: MenuPageProps) {
  return (
    <main className="space-y-10 py-12">
      <Container>
        <Section title={data.hero.title} subtitle={data.hero.description}>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{data.hero.note}</p>
        </Section>
        <MenuCategoryNav categories={data.categories} />
        <MenuGrid categories={data.categories} />
      </Container>
    </main>
  );
}
