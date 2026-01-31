import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "MEP Consultancy Services | Tanti Automatics",
  description: "End-to-end MEP consultancy services for mechanical, electrical, and plumbing systems. Smart, efficient, and reliable building systems designed for comfort, safety, and energy efficiency.",
  openGraph: {
    title: "MEP Consultancy Services | Tanti Automatics",
    description: "End-to-end MEP consultancy services for mechanical, electrical, and plumbing systems. Smart, efficient, and reliable building systems.",
    type: "website",
  },
}

export default function MEPLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}


