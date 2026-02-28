"use client";

import { FileText, Home } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useWorkspace } from "@/context/workspace-context";
import { ThemeToggle } from "@/components/ThemeToggle";

export function BreadcrumbNav() {
  const { workspace } = useWorkspace();
  const pathname = usePathname();
  const isPersonal = workspace.type === "personal";

  const getPageName = (): string => {
    if (isPersonal) {
      const personalMap: Record<string, string> = {
        "/dashboard": "Dashboard",
        "/dashboard/profile": "Profile",
        "/dashboard/security": "Security",
        "/dashboard/sessions": "Sessions",
      };
      return personalMap[pathname] ?? "Home";
    }

    // For org routes like /organization/[slug]/leads
    const segments = pathname.split("/");
    const lastSegment = segments[segments.length - 1];
    const orgPageMap: Record<string, string> = {
      dashboard: "Dashboard",
      leads: "Leads",
      "ai-chatbot": "AI Chatbot",
      general: "General",
      members: "Members",
      subscription: "Subscription",
      credits: "Credits",
    };

    // If /organization/[slug] (no extra segment or slug is last), it's Dashboard
    if (segments.length <= 3) {
      return "Dashboard";
    }
    return orgPageMap[lastSegment] ?? "Dashboard";
  };

  return (
    <div
      className="w-full flex items-center gap-2 px-6 py-3 "
      suppressHydrationWarning>
      <Home className="size-4 text-muted-foreground" />
      <Breadcrumb className="w-full">
        <BreadcrumbList className="flex justify-between">
        <BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink
              href={isPersonal ? "/dashboard" : "#"}
              className="text-sm">
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          {!isPersonal && workspace.organization && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href={`/organization/${workspace.organization.slug}`}
                  className="text-sm">
                  {workspace.organization.name}
                </BreadcrumbLink>
              </BreadcrumbItem>
            </>
          )}
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="text-sm">{getPageName()}</BreadcrumbPage>
          </BreadcrumbItem>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <ThemeToggle />
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
