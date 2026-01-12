import { redirect } from "next/navigation";

import { routes } from "@/lib/routes";

export const metadata = {
  title: "Events & Deals | Party Fowl",
};

export default function EventsDealsPage() {
  redirect(routes.news);
}
