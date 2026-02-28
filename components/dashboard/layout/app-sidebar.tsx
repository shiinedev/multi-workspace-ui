"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useWorkspace } from "@/context/workspace-context";
import { getNavigationConfig } from "@/config/navigation";
import { WorkspaceSwitcher } from "@/components/dashboard/layout/workspace-switcher";
import { SidebarNav } from "@/components/dashboard/layout/sidebar-nav";
import { UserFooter } from "@/components/dashboard/layout/user-footer";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { workspace } = useWorkspace();
  const navConfig = getNavigationConfig(workspace.type);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <WorkspaceSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <SidebarNav sections={navConfig.sections} />
      </SidebarContent>
      <SidebarFooter>
        <UserFooter />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
