import { Metadata } from "next";
import { redirect } from "next/navigation";

export default function DashboardPage() {
  redirect("/dashboard/user");
}

const metadat: Metadata = {
  title: "Dashboard",
  description: "The Multi-workspace Dashboard",
};
