"use client";

import { DashboardShell } from "@/components/dashboard/layout/dashboard-shell";
import { organizations } from "@/config/mock-data";
import type { Workspace } from "@/types/navigation";

interface OrgLayoutClientProps {
  children: React.ReactNode;
  slug: string;
}

export function OrgLayoutClient({ children, slug }: OrgLayoutClientProps) {
  const org = organizations.find((o) => o.slug === slug);

  const initialWorkspace: Workspace = org
    ? { type: "organization", organization: org }
    : { type: "personal" };

  return (
    <DashboardShell initialWorkspace={initialWorkspace}>
      {children}
    </DashboardShell>
  );
}
