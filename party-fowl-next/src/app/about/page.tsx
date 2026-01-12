import AboutPage from "@/sections/AboutPage/AboutPage";
import { aboutPageData } from "@/lib/about/about.mock";

export const metadata = {
  title: "About Party Fowl",
  description:
    "Party Fowl is a bold brand statement built on precise heat, neon intention, and a simple invite: don't wait, celebrate.",
};

export default function AboutRoute() {
  return <AboutPage data={aboutPageData} />;
}
