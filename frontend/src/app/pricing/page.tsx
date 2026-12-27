import type { Metadata } from "next";
import { PricingSection } from "@/components/sections/PricingSection";

export const metadata: Metadata = {
  title: "Pricing — Curavex",
  description:
    "Curavex plans and quotas: Free tier for single-patient clinical scoring and API keys, plus Enterprise plans for custom volume and private deployments.",
  alternates: { canonical: "https://curavex.pages.dev/pricing" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://curavex.pages.dev/pricing",
    siteName: "Curavex by Krish Ujeniya",
    title: "Pricing — Curavex",
    description:
      "Curavex plans and quotas: Free tier for single-patient clinical scoring and API keys, plus Enterprise plans for custom volume and private deployments.",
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
    title: "Pricing — Curavex",
    description:
      "Curavex plans and quotas: Free tier for single-patient clinical scoring and API keys, plus Enterprise plans for custom volume and private deployments.",
    images: [
      {
        url: "/assets/social-card.png",
        alt: "Curavex by Krish Ujeniya — Clinical Treatment Response & MLOps Platform",
      },
    ],
  },
};

export default function PricingPage() {
  return <PricingSection />;
}
