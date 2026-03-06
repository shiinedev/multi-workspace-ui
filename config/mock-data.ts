import type { Organization, User } from "@/types/navigation";

export const currentUser: User = {
  id: "user-1",
  name: "James Scott",
  email: "james.scott@gmail.com",
  avatar: "",
};

export const organizations: Organization[] = [
  {
    id: "org-1",
    name: "OpenAI",
    slug: "openai",
    memberCount: 1,
  },
  {
    id: "org-2",
    name: "shiinedev's organization",
    slug: "shiinedev",
    memberCount: 3,
  },
  {
    id: "org-3",
    name: "My organization",
    slug: "new-one",
    memberCount: 5,
  },
];

export const dashboardStats = [
  {
    title: "Emails Sent",
    description: "Total emails delivered",
    value: "2k",
    change: "+18%",
    trend: "up" as const,
    data: [
      { month: "May 25", value: 30 },
      { month: "Jul 25", value: 45 },
      { month: "Sep 25", value: 35 },
      { month: "Nov 25", value: 50 },
    ],
  },
  {
    title: "Delivery Rate",
    description: "Successfully delivered",
    value: "99.9%",
    change: "+2.3%",
    trend: "up" as const,
    data: [
      { month: "May 25", value: 95 },
      { month: "Jul 25", value: 97 },
      { month: "Sep 25", value: 96 },
      { month: "Nov 25", value: 99 },
    ],
  },
  {
    title: "Subscribers",
    description: "Active email list size",
    value: "6k",
    change: "+12%",
    trend: "up" as const,
    data: [
      { month: "May 25", value: 40 },
      { month: "Jul 25", value: 55 },
      { month: "Sep 25", value: 50 },
      { month: "Nov 25", value: 65 },
    ],
  },
  {
    title: "Bounce Rate",
    description: "Failed deliveries",
    value: "2.2%",
    change: "-0.8%",
    trend: "down" as const,
    data: [
      { month: "May 25", value: 50 },
      { month: "Jul 25", value: 40 },
      { month: "Sep 25", value: 45 },
      { month: "Nov 25", value: 35 },
    ],
  },
];

export const emailsSentChartData = [
  { date: "Oct 5", sent: 120, delivered: 110, bounced: 10 },
  { date: "Oct 10", sent: 150, delivered: 140, bounced: 10 },
  { date: "Oct 15", sent: 180, delivered: 170, bounced: 10 },
  { date: "Oct 20", sent: 160, delivered: 155, bounced: 5 },
  { date: "Oct 25", sent: 200, delivered: 195, bounced: 5 },
  { date: "Oct 30", sent: 220, delivered: 210, bounced: 10 },
  { date: "Nov 4", sent: 250, delivered: 240, bounced: 10 },
  { date: "Nov 9", sent: 230, delivered: 225, bounced: 5 },
  { date: "Nov 14", sent: 280, delivered: 270, bounced: 10 },
  { date: "Nov 19", sent: 260, delivered: 255, bounced: 5 },
  { date: "Nov 24", sent: 300, delivered: 290, bounced: 10 },
  { date: "Nov 29", sent: 320, delivered: 310, bounced: 10 },
  { date: "Dec 4", sent: 290, delivered: 285, bounced: 5 },
  { date: "Dec 9", sent: 340, delivered: 330, bounced: 10 },
  { date: "Dec 15", sent: 360, delivered: 350, bounced: 10 },
];
