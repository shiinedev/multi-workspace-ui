"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { resolveNavHref } from "@/config/navigation";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import type { NavSection } from "@/types/navigation";
import { useAtomValue } from "jotai";
import { activeWorksapceAtom } from "@/context/activeAtom";

interface SidebarNavProps {
  sections: NavSection[];
}

export function SidebarNav({ sections }: SidebarNavProps) {
  const pathname = usePathname();
  const activeWorksapce = useAtomValue(activeWorksapceAtom);
  const orgSlug =
    activeWorksapce.type === "organization"
      ? activeWorksapce.organization?.slug
      : undefined;

  return (
    <>
      {sections.map((section) => (
        <SidebarGroup key={section.title}>
          <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
          <SidebarMenu>
            {section.items.map((item) => {
              const resolvedHref = resolveNavHref(
                item,
                activeWorksapce.type,
                orgSlug,
              );
              const isActive = pathname === resolvedHref;
              const Icon = item.icon;

              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive}
                    tooltip={item.label}
                  >
                    <Link href={resolvedHref}>
                      <Icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </>
  );
}
