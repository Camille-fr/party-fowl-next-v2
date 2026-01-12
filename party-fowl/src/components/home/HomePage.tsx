import Container from "@/components/ui/Container";
import CateringPromo from "./sections/CateringPromo";
import ContactForm from "./sections/ContactForm";
import CTABand from "./sections/CTABand";
import FooterCTA from "./sections/FooterCTA";
import HeroCarousel from "./sections/HeroCarousel";
import LatestNews from "./sections/LatestNews";
import MenuCarousel from "./sections/MenuCarousel";
import ReelsRail from "./sections/ReelsRail";
import type { HomeData } from "@/content/home.mock";

type HomePageProps = {
  data: HomeData;
};

export default function HomePage({ data }: HomePageProps) {
  return (
    <main className="space-y-16 py-10">
      <Container>
        <HeroCarousel slides={data.heroSlides} />
        <ReelsRail reels={data.reels} />
        <MenuCarousel highlights={data.menuHighlights} />
        <CateringPromo promo={data.cateringPromo} />
        <LatestNews news={data.newsUpdates} />
      </Container>
      <CTABand cta={data.mainCTA} />
      <Container>
        <ContactForm contact={data.contact} />
      </Container>
      <FooterCTA cta={data.footerCTA} />
    </main>
  );
}
