"use client";

import { WorkspaceProvider } from "@/context/workspace-context";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { AppSidebar } from "@/components/dashboard/layout/app-sidebar";
import { BreadcrumbNav } from "@/components/dashboard/layout/breadcrumb-nav";
import type { Workspace } from "@/types/navigation";

interface DashboardShellProps {
  children: React.ReactNode;
  initialWorkspace?: Workspace;
}

export function DashboardShell({
  children,
  initialWorkspace,
}: DashboardShellProps) {
  return (
    <WorkspaceProvider initialWorkspace={initialWorkspace}>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="sticky top-0 z-10  bg-background flex h-14 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
            <div className="w-full flex items-center gap-2 px-3">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2" />
              <BreadcrumbNav />
            </div>
          </header>
          <div className="flex-1 overflow-y-auto">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </WorkspaceProvider>
  );
}
