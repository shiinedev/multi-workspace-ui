"use client";

import { Plus, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { organizations } from "@/config/mock-data";
import { useSetAtom } from "jotai";
import { activeWorksapceAtom } from "@/context/activeAtom";
import { useRouter } from "next/navigation";
import { Organization } from "@/types/navigation";

export function PersonalDashboardContent() {
  console.log("Organizations", organizations);
  const setActiveWorkspaceAtom = useSetAtom(activeWorksapceAtom);
  const router = useRouter();

  const handleSelectOrganization = (org: Organization) => {
    setActiveWorkspaceAtom({ type: "organization", organization: org });
    router.push(`/dashboard/organization/${org.slug}`);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-balance">Your Organizations</h1>
      <div className="grid grid-cols-1 gap-4 mt-6 sm:grid-cols-2 lg:grid-cols-3">
        {organizations.map((org) => (
          <Card key={org.id} className="gap-0 justify-between">
            <CardContent className="px-6 pt-0">
              <div className="flex items-center gap-2">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-foreground text-background text-sm font-bold">
                  {org.name.charAt(0).toUpperCase()}
                </span>
                <span className="font-semibold text-sm">{org.name}</span>
              </div>
            </CardContent>
            <div className="flex items-center justify-between px-6 pb-4">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="size-3.5" />
                <span>
                  {org.memberCount} member{org.memberCount !== 1 ? "s" : ""}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-7 text-xs"
                onClick={() => handleSelectOrganization(org)}
              >
                Open
              </Button>
            </div>
          </Card>
        ))}

        <Card className="gap-0 border-dashed">
          <CardContent className="flex flex-1 items-center justify-center px-6">
            <button
              type="button"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <Plus className="size-4" />
              <span>Create an Organization</span>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
