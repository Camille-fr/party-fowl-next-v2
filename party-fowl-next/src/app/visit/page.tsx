import { redirect } from "next/navigation";

import { routes } from "@/lib/routes";

export const metadata = {
  title: "Visit | Party Fowl",
};

export default function VisitPage() {
  redirect(routes.locations);
}
