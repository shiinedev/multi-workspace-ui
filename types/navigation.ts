import { type LucideIcon } from "lucide-react";

export type WorkspaceType = "personal" | "organization";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export interface NavigationConfig {
  sections: NavSection[];
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  avatar?: string;
  memberCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Workspace {
  type: WorkspaceType;
  organization: Organization | null;
}
