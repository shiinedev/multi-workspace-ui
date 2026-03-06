"use client";

import { DashboardShell } from "@/components/dashboard/layout/dashboard-shell";

interface OrgLayoutClientProps {
  children: React.ReactNode;
  slug: string;
}

export function OrgLayoutClient({ children, slug }: OrgLayoutClientProps) {
  return <DashboardShell>{children}</DashboardShell>;
}
