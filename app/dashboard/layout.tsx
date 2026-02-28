import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking I Dashboard",
  description: "Multi-workspace dashboard with personal and organization views",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
