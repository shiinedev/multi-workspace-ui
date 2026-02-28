"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useWorkspace } from "@/context/workspace-context"
import { resolveNavHref } from "@/config/navigation"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import type { NavSection } from "@/types/navigation"

interface SidebarNavProps {
  sections: NavSection[]
}

export function SidebarNav({ sections }: SidebarNavProps) {
  const pathname = usePathname()
  const { workspace } = useWorkspace()
  const orgSlug =
    workspace.type === "organization" ? workspace.organization?.slug : undefined

  return (
    <>
      {sections.map((section) => (
        <SidebarGroup key={section.title}>
          <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
          <SidebarMenu>
            {section.items.map((item) => {
              const resolvedHref = resolveNavHref(item, workspace.type, orgSlug)
              const isActive = pathname === resolvedHref
              const Icon = item.icon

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
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </>
  )
}
