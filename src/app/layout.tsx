import type { Metadata } from "next"
import "../styles/globals.sass"

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio dev front-end",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
