import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Controls Products | Tanti Automatics",
  description: "Comprehensive automation product portfolio powered by global brands. Residential and commercial controls for lighting, HVAC, security, and building management.",
  openGraph: {
    title: "Controls Products | Tanti Automatics",
    description: "Comprehensive automation product portfolio powered by global brands. Residential and commercial controls for lighting, HVAC, security, and building management.",
    type: "website",
  },
}

export default function ControlsProductsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
