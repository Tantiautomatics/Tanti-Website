import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Legrand IoT Solutions | Tanti Automatics",
  description: "Smart, seamless, and stylish Legrand IoT-based smart home solutions. Retrofit-friendly automation for modern homes, apartments, and villas across South India.",
  openGraph: {
    title: "Legrand IoT Solutions | Tanti Automatics",
    description: "Smart, seamless, and stylish Legrand IoT-based smart home solutions. Retrofit-friendly automation for modern homes.",
    type: "website",
  },
}

export default function LegrandIotLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
