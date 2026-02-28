"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import { useRouter, usePathname } from "next/navigation"
import type { Workspace, Organization } from "@/types/navigation"

interface WorkspaceContextValue {
  workspace: Workspace
  setPersonal: () => void
  setOrganization: (org: Organization) => void
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(
  undefined
)

export function WorkspaceProvider({
  children,
  initialWorkspace,
}: {
  children: React.ReactNode
  initialWorkspace?: Workspace
}) {
  const router = useRouter()
  const pathname = usePathname()

  const [workspace, setWorkspace] = useState<Workspace>(
    initialWorkspace ?? { type: "personal" }
  )

  const setPersonal = useCallback(() => {
    setWorkspace({ type: "personal" })
    router.push("/dashboard/user")
  }, [router])

  const setOrganization = useCallback(
    (org: Organization) => {
      setWorkspace({ type: "organization", organization: org })
      router.push(`/dashboard/organization/${org.slug}`)
    },
    [router]
  )

  return (
    <WorkspaceContext.Provider
      value={{
        workspace,
        setPersonal,
        setOrganization,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  )
}

export function useWorkspace(): WorkspaceContextValue {
  const context = useContext(WorkspaceContext)
  if (!context) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider")
  }
  return context
}
