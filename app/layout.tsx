import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://oneatlas.dev"),
  title: {
    default: "OneAtlas.dev - AI-native runtime app platform",
    template: "%s | OneAtlas.dev"
  },
  description: "Runtime-generated operational apps that stay editable through schemas, templates, conversational mutations, and deployment-aware governance.",
  keywords: ["AI app builder", "runtime app platform", "operational apps", "schema-driven apps", "AI-native workflows"],
  openGraph: {
    title: "OneAtlas.dev",
    description: "AI-native runtime infrastructure for editable operational applications.",
    url: "https://oneatlas.dev",
    siteName: "OneAtlas.dev",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "OneAtlas.dev",
    description: "AI-native runtime infrastructure for editable operational applications."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
