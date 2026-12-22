import type { Metadata } from "next";
import { HomeRedesign } from "@/app/home-redesign";
import { redesignDescription, redesignTitle } from "@/lib/redesign-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: redesignTitle },
  description: redesignDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: redesignTitle,
    description: redesignDescription,
    url: "/",
    images: [
      {
        url: "/brand/solas-facebook.png",
        width: 1200,
        height: 630,
        alt: "The Solas Guide logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: redesignTitle,
    description: redesignDescription,
    images: ["/brand/solas-facebook.png"],
  },
};

export default function HomePage() {
  return <HomeRedesign />;
}
