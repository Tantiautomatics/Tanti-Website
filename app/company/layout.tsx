import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Company Overview | Tanti Automatics Pvt Ltd",
  description: "Established in 2009, Tanti Automatics delivers quality, integrated smart building solutions with 15+ years of experience, 550+ projects completed, and 150+ professionals.",
  openGraph: {
    title: "Company Overview | Tanti Automatics Pvt Ltd",
    description: "Leading automation and electrical contracting company with 15+ years of experience delivering turnkey smart building solutions.",
    type: "website",
  },
}

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}


