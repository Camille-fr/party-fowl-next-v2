import MenuPageClient from "@/components/menu/MenuPage.client";
import { menuData } from "@/content/menu.mock";

export default function MenuRoute() {
  return <MenuPageClient data={menuData} />;
}
