import {
  Home,
  LayoutDashboard,
  Users,
  Bot,
  Settings,
  UserCircle,
  Shield,
  Monitor,
  CreditCard,
  Coins,
  Wrench,
  BookOpen,
} from "lucide-react"
import type { NavigationConfig } from "@/types/navigation"

export const personalNavigation: NavigationConfig = {
  sections: [
    {
      title: "Application",
      items: [
        {
          label: "Home",
          href: "/dashboard",
          icon: Home,
        },
      ],
    },
    {
      title: "Settings",
      items: [
        {
          label: "Profile",
          href: "/dashboard/profile",
          icon: UserCircle,
        },
        {
          label: "Security",
          href: "/dashboard/security",
          icon: Shield,
        },
        {
          label: "Sessions",
          href: "/dashboard/sessions",
          icon: Monitor,
        },
      ],
    },
  ],
} as const

export const organizationNavigation: NavigationConfig = {
  sections: [
    {
      title: "Application",
      items: [
        {
          label: "Dashboard",
          href: "",
          icon: LayoutDashboard,
        },
        {
          label: "Bookings",
          href: "/bookings",
          icon: BookOpen,
        },
        {
          label: "Services",
          href: "/services",
          icon: Wrench,
        },
        {
          label: "Staff",
          href: "/staff",
          icon: Users,
        },
        {
          label: "AI Chatbot",
          href: "/ai-chatbot",
          icon: Bot,
        },
      ],
    },
    {
      title: "Settings",
      items: [
        {
          label: "General",
          href: "/general",
          icon: Settings,
        },
        {
          label: "Members",
          href: "/members",
          icon: Users,
        },
        {
          label: "Subscription",
          href: "/subscription",
          icon: CreditCard,
        },
        {
          label: "Credits",
          href: "/credits",
          icon: Coins,
        },
      ],
    },
  ],
} as const

export function getNavigationConfig(
  type: "personal" | "organization"
): NavigationConfig {
  return type === "personal" ? personalNavigation : organizationNavigation
}

/**
 * Resolves the href for a navigation item.
 * For personal nav, hrefs are absolute (e.g. /dashboard, /dashboard/profile).
 * For org nav, hrefs are relative suffixes appended to /organization/[slug].
 */
export function resolveNavHref(
  item: { href: string },
  workspaceType: "personal" | "organization",
  orgSlug?: string
): string {
  if (workspaceType === "personal") {
    return item.href
  }
  return `/dashboard/organization/${orgSlug}${item.href}`
}
