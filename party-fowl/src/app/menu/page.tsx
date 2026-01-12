import MenuPage from "@/components/menu/MenuPage";
import { menuData } from "@/content/menu.mock";

export default function MenuRoute() {
  return <MenuPage data={menuData} />;
}
