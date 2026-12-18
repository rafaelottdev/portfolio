import type { Metadata } from "next"
import "../styles/globals.sass"

export const metadata: Metadata = {
  title: "Rafael Ott - Desenvolvedor Front-End",
  description: "Portfolio desenvolvedor web front-end",
  icons: {
    icon: "/img/logo/favicon.ico",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
