import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Residential Automation | Tanti Automatics",
  description: "Intelligent automation designed for modern living. Smart home solutions that enhance comfort, security, energy efficiency, and everyday convenience.",
  openGraph: {
    title: "Residential Automation | Tanti Automatics",
    description: "Intelligent automation designed for modern living. Smart home solutions for comfort, security, and energy efficiency.",
    type: "website",
  },
}

export default function ResidentialLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

