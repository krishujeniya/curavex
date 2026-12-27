import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ToastList, ToastProvider } from "@/components/wensity/toast";
import { ClerkAuthWrapper } from "@/components/auth/ClerkAuthWrapper";
import { CuravexProvider } from "@/components/providers/CuravexProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://curavex.pages.dev"),
  title: "Curavex: Clinical Treatment Response & MLOps by Krish Ujeniya",
  description:
    "Curavex is a clinical treatment-response regression and MLOps governance platform built by Krish Ujeniya (krishujeniya) with Next.js, FastAPI, and scikit-learn.",
  authors: [{ name: "Krish Ujeniya", url: "https://github.com/krishujeniya" }],
  creator: "Krish Ujeniya",
  publisher: "Krish Ujeniya",
  keywords: [
    "Curavex",
    "Krish Ujeniya",
    "krishujeniya",
    "Curavex Krish Ujeniya",
    "clinical treatment response",
    "pharmacology MLOps",
    "drug efficacy prediction",
    "model drift detection",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://curavex.pages.dev/",
  },
  icons: {
    icon: "/assets/curavex-mark.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://curavex.pages.dev/",
    siteName: "Curavex by Krish Ujeniya",
    title: "Curavex: Clinical Treatment Response & MLOps by Krish Ujeniya",
    description:
      "Clinical treatment-response regression and drift observability platform built by Krish Ujeniya (krishujeniya).",
    images: [
      {
        url: "/assets/social-card.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Curavex by Krish Ujeniya — Clinical Treatment Response & MLOps Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@krishujeniya",
    creator: "@krishujeniya",
    title: "Curavex: Clinical Treatment Response & MLOps by Krish Ujeniya",
    description:
      "Clinical treatment-response regression and MLOps platform built by Krish Ujeniya (krishujeniya).",
    images: [
      {
        url: "/assets/social-card.png",
        alt: "Curavex by Krish Ujeniya — Clinical Treatment Response & MLOps Platform",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://krishujeniya.pages.dev/#person",
      name: "Krish Ujeniya",
      alternateName: ["krishujeniya", "@krishujeniya"],
      url: "https://krishujeniya.pages.dev/",
      jobTitle: "Software Engineer & AI Systems Architect",
      sameAs: [
        "https://github.com/krishujeniya",
        "https://www.linkedin.com/in/krishujeniya",
        "https://x.com/krishujeniya",
        "https://krishujeniya.pages.dev/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://curavex.pages.dev/#website",
      name: "Curavex",
      alternateName: "Curavex by Krish Ujeniya",
      url: "https://curavex.pages.dev/",
      author: { "@id": "https://krishujeniya.pages.dev/#person" },
      publisher: { "@id": "https://krishujeniya.pages.dev/#person" },
    },
    {
      "@type": "WebPage",
      "@id": "https://curavex.pages.dev/#webpage",
      url: "https://curavex.pages.dev/",
      name: "Curavex: Clinical Treatment Response & MLOps by Krish Ujeniya",
      description:
        "Clinical treatment-response regression and drift observability platform built by Krish Ujeniya (krishujeniya).",
      primaryImageOfPage: "https://curavex.pages.dev/assets/social-card.png",
      isPartOf: { "@id": "https://curavex.pages.dev/#website" },
      about: { "@id": "https://curavex.pages.dev/#software" },
      author: { "@id": "https://krishujeniya.pages.dev/#person" },
      publisher: { "@id": "https://krishujeniya.pages.dev/#person" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://curavex.pages.dev/#software",
      name: "Curavex",
      applicationCategory: "MedicalBusinessApplication",
      operatingSystem: "All",
      description:
        "Clinical treatment-response regression and pharmacology MLOps platform for single-patient efficacy prediction and KS/PSI drift monitoring.",
      url: "https://curavex.pages.dev/",
      codeRepository: "https://github.com/krishujeniya/curavex",
      image: "https://curavex.pages.dev/assets/social-card.png",
      screenshot: "https://curavex.pages.dev/assets/social-card.png",
      programmingLanguage: ["TypeScript", "Python"],
      keywords:
        "Curavex, Krish Ujeniya, krishujeniya, clinical MLOps, treatment response regression",
      author: { "@id": "https://krishujeniya.pages.dev/#person" },
      creator: { "@id": "https://krishujeniya.pages.dev/#person" },
      publisher: { "@id": "https://krishujeniya.pages.dev/#person" },
    },
    {
      "@type": "FAQPage",
      "@id": "https://curavex.pages.dev/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Curavex?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Curavex is a clinical treatment-response regression and MLOps governance platform built by Krish Ujeniya (krishujeniya). It predicts patient improvement scores from demographics and compound dosing, scores CSV cohorts, and monitors Kolmogorov-Smirnov and PSI drift.",
          },
        },
        {
          "@type": "Question",
          name: "Who built Curavex?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Curavex was engineered and developed by Krish Ujeniya (@krishujeniya), and is open-source at https://github.com/krishujeniya/curavex.",
          },
        },
        {
          "@type": "Question",
          name: "What stack powers Curavex?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Curavex uses a Next.js 16 App Router static frontend with Tailwind CSS v4 and Wensity UI components on Cloudflare Pages, backed by a FastAPI and scikit-learn MLOps service and Cloudflare Workers edge caching.",
          },
        },
      ],
    },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('curavex-theme');var d=(t==='dark')||(t!=='light'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;var m=d?'dark':'light';r.setAttribute('data-theme',m);r.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#050505" media="(prefers-color-scheme: dark)" />
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="https://curavex.pages.dev/llms.txt" />
        <link rel="alternate" type="text/plain" title="LLMs Full Documentation" href="https://curavex.pages.dev/llms-full.txt" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-dvh flex flex-col bg-[var(--cv-canvas)] text-[var(--cv-text-primary)] font-sans selection:bg-[var(--cv-accent)] selection:text-[var(--cv-on-accent)]">
        <a className="skip-link" href="#main-content">
          Skip to workspace
        </a>
        <ClerkAuthWrapper>
          <ToastProvider>
            <CuravexProvider>{children}</CuravexProvider>
            <ToastList placement="bottom-right" />
          </ToastProvider>
        </ClerkAuthWrapper>
      </body>
    </html>
  );
}
