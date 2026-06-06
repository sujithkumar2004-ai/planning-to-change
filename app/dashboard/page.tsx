import { redirect } from "next/navigation";
import { DashboardApp } from "@/components/DashboardApp";
import { isAuthenticated } from "@/lib/auth";

export default function DashboardPage() {
  if (!isAuthenticated()) {
    redirect("/");
  }

  return <DashboardApp />;
}
