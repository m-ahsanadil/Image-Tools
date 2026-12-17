import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Image Resizer — Resize Images to Exact Dimensions",
  description:
    "Resize JPEG, PNG, WebP images to exact pixel dimensions for free. Lock aspect ratio to prevent distortion. Outputs JPG, PNG, or WebP.",
  openGraph: {
    title: "Image Resizer — ImageTools",
    description: "Resize images to any dimension while keeping aspect ratio.",
    url: `${SITE_URL}/resize`,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
