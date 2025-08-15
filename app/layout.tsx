import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Tiny Talks Therapy - Child & Teen Counseling Services",
  description:
    "Professional therapy services for children and teens. Helping with anxiety, stress, depression, and academic performance in a warm, supportive environment.",
  generator: "v0.app",
  keywords: "therapy, counseling, children, teens, anxiety, depression, academic performance",
  openGraph: {
    title: "Tiny Talks Therapy - Child & Teen Counseling Services",
    description: "Professional therapy services for children and teens in a warm, supportive environment.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
