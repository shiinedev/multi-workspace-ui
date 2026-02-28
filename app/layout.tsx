import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import '../styles/globals.css'
import { ThemeProvider } from '@/components/theme-provider';

const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Multi-workspace dashboard with personal and organization views',
}
  
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
    
  return (
    <html lang="en">
      <body className="font-sans antialiased" suppressHydrationWarning>
         <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          storageKey="org-dashboard-theme"
          disableTransitionOnChange>
             {children}
          </ThemeProvider>
       
      </body>
    </html>
  )
}
