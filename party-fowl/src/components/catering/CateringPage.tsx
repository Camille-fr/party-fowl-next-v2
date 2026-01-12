import Section from "@/components/ui/Section";
import type { CateringData } from "@/content/catering.mock";
import CateringForm from "./components/CateringForm";
import CateringPackages from "./components/CateringPackages";

type CateringPageProps = {
  data: CateringData;
};

export default function CateringPage({ data }: CateringPageProps) {
  return (
    <main className="space-y-10 py-12">
      <Section title={data.hero.title} subtitle={data.hero.body} />
      <CateringPackages packages={data.packages} />
      <CateringForm cta={data.contactCTA} />
    </main>
  );
}
