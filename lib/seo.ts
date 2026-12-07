import type { Metadata } from "next"

interface SEOConfig {
  title: string
  description: string
  keywords?: string[]
  author?: string
  url?: string
  image?: string
  locale?: string
  alternateLocales?: string[]
}

export function generateSEO({
  title,
  description,
  keywords = [],
  author = "Kholil Abdi Prasetiyo",
  url = "https://kholil-portfolio.vercel.app",
  image = "/og-image.jpg",
  locale = "en",
  alternateLocales = ["id"],
}: SEOConfig): Metadata {
  const fullTitle = title.includes("Kholil") ? title : `${title} | Kholil Abdi Prasetiyo`

  return {
    metadataBase: new URL(url),
    title: fullTitle,
    description,
    keywords: keywords.join(", "),
    authors: [{ name: author }],
    creator: author,
    publisher: author,

    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Kholil Abdi Prasetiyo - Portfolio",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale,
      type: "website",
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    alternates: {
      canonical: url,
      languages: {
        [locale]: url,
        ...Object.fromEntries(alternateLocales.map((alternateLocale) => [alternateLocale, `${url}/${alternateLocale}`])),
      },
    },
  }
}

export const defaultSEO = {
  title: "Kholil Abdi Prasetiyo - Portfolio",
  description: "Kholil Abdi Prasetiyo - Portfolio Project",
  keywords: ["Kholil Abdi Prasetiyo", "Kholilapras"],
}
