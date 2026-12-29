import type { Metadata } from "next"
import "../styles/globals.sass"

export const metadata: Metadata = {
  metadataBase: new URL("https://SEU-DOMINIO.com.br"),

  title: "Rafael Ott - Desenvolvedor Front-End",
  description:
    "Conheça Rafael Ott, desenvolvedor front-end especializado em React, Next.js, JavaScript e TypeScript. Confira projetos e habilidades.",

  alternates: {
    canonical: "/",
  },

  authors: [{ name: "Rafael Ott" }],

  openGraph: {
    title: "Rafael Ott - Desenvolvedor Front-End",
    description:
      "Conheça meus projetos, habilidades e trajetória como desenvolvedor front-end.",
    url: "/",
    siteName: "Rafael Ott Portfolio",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/home.png",
        width: 1200,
        height: 630,
        alt: "Portfólio de Rafael Ott, desenvolvedor front-end",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Rafael Ott - Desenvolvedor Front-End",
    description:
      "Conheça meus projetos e habilidades como desenvolvedor front-end.",
    images: [
      {
        url: "/home.png",
        alt: "Portfólio de Rafael Ott, desenvolvedor front-end",
      },
    ],
  },

  icons: {
    icon: "/img/logo/favicon.ico",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateCreated: "2026-12-27",
  dateModified: "2026-12-27",
  mainEntity: {
    "@type": "Person",
    name: "Rafael Ott",
    url: "https://SEU-DOMINIO.com.br",
    jobTitle: "Desenvolvedor Front-End",
    image: "https://SEU-DOMINIO.com.br/img/sua-foto.webp",
    sameAs: [
      "https://github.com/rafaelottdev",
      "https://www.linkedin.com/in/rafael-ott-8435572b1/",
    ],
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  )
}
