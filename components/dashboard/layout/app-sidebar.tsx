"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import { getNavigationConfig } from "@/config/navigation";
import { WorkspaceSwitcher } from "@/components/dashboard/layout/workspace-switcher";
import { SidebarNav } from "@/components/dashboard/layout/sidebar-nav";
import { UserFooter } from "@/components/dashboard/layout/user-footer";
import { useAtomValue } from "jotai";
import { activeWorksapceAtom } from "@/context/activeAtom";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const activeType = useAtomValue(activeWorksapceAtom);
  const navConfig = getNavigationConfig(activeType.type);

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
