
import type { Metadata } from "next"
import { Geist_Mono, Raleway } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Avuxeni | A Xitsonga Initiative",
  description:
    "A digital home for the Xitsonga language, culture and people.",
  metadataBase: new URL("https://avuxeni.com"),
  openGraph: {
    title: "Avuxeni",
    description:
      "A digital home for the Xitsonga language, culture and people.",
    url: "https://avuxeni.com",
    siteName: "Avuxeni",
    type: "website",
  },
}

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        raleway.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
