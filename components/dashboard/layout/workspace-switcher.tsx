"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, Plus, Search, User } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
// import { useWorkspace } from "@/context/workspace-context"
import { organizations } from "@/config/mock-data";
import type { Organization } from "@/types/navigation";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { activeWorksapceAtom } from "@/context/activeAtom";
import { useRouter } from "next/navigation";

export function WorkspaceSwitcher() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const { isMobile } = useSidebar();

  const activeWorkspace = useAtomValue(activeWorksapceAtom);
  const setActive = useSetAtom(activeWorksapceAtom);

  const isPersonal = activeWorkspace.type === "personal";
  const currentLabel = isPersonal
    ? "Personal"
    : (activeWorkspace.organization?.name ?? "Organization");

  const filteredOrgs = organizations.filter((org) =>
    org.name.toLowerCase().includes(search.toLowerCase()),
  );

  function handleSelectPersonal() {
    // setPersonal()
    setActive({ type: "personal", organization: null });
    setOpen(false);
    setSearch("");
    router.push("/dashboard/user");
  }

  function handleSelectOrg(org: Organization) {
    // setOrganization(org)
    setActive({ type: "organization", organization: org });
    setOpen(false);
    setSearch("");
    router.push(`/dashboard/organization/${org.slug}`);
  }

  const triggerIcon = isPersonal ? (
    <User className="size-4" />
  ) : (
    <span className="flex size-4 shrink-0 items-center justify-center rounded-sm bg-foreground text-background text-[10px] font-semibold">
      {currentLabel.charAt(0)}
    </span>
  );

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg border bg-sidebar-accent text-sidebar-accent-foreground">
                {triggerIcon}
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{currentLabel}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </PopoverTrigger>
          <PopoverContent
            className="w-[260px] p-0"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <div className="flex items-center gap-2 border-b px-3 py-2">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <Input
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 border-0 p-0 shadow-none focus-visible:ring-0 text-sm"
              />
            </div>
            <div className="p-1">
              <button
                type="button"
                onClick={handleSelectPersonal}
                className={cn(
                  "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm cursor-pointer hover:bg-accent",
                  isPersonal && "bg-accent",
                )}
              >
                <User className="size-5 shrink-0" />
                <span className="flex-1 text-left">Personal</span>
                {isPersonal && (
                  <Check className="size-4 shrink-0 text-primary" />
                )}
              </button>
            </div>
            <Separator />
            <div className="p-1">
              <p className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                Your Organizations ({filteredOrgs.length})
              </p>
              {filteredOrgs.map((org) => {
                const isSelected =
                  activeWorkspace.type === "organization" &&
                  activeWorkspace.organization?.id === org.id;
                return (
                  <button
                    type="button"
                    key={org.id}
                    onClick={() => handleSelectOrg(org)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm cursor-pointer hover:bg-accent",
                      isSelected && "bg-accent",
                    )}
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-sm bg-muted text-xs font-semibold">
                      {org.name.charAt(0).toUpperCase()}
                    </span>
                    <span className="flex-1 text-left truncate">
                      {org.name}
                    </span>
                    {isSelected && (
                      <Check className="size-4 shrink-0 text-primary" />
                    )}
                  </button>
                );
              })}
            </div>
            <Separator />
            <div className="p-1">
              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm cursor-pointer hover:bg-accent text-muted-foreground"
              >
                <Plus className="size-4 shrink-0" />
                <span>Create an Organization</span>
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
