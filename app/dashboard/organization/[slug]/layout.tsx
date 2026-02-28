import { OrgLayoutClient } from "./org-layout-client"

export default async function OrganizationLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  return <OrgLayoutClient slug={slug}>{children}</OrgLayoutClient>
}
