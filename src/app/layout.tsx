import { KitAccessProvider } from "@/components/feedback/kit-access";
import { publicPath } from "@/lib/public-path";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const editorial = localFont({
  src: "../styles/fonts/dm-serif-display-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--loaded-font-editorial",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});
const body = localFont({
  src: [
    { path: "../styles/fonts/source-sans-3-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../styles/fonts/source-sans-3-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../styles/fonts/source-sans-3-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--loaded-font-body",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  title: { default: "Kyro Learning", template: "%s | Kyro Learning" },
  metadataBase: new URL("https://kyrolearning.com"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Kyro Learning",
    locale: "en_IN",
    title: "Kyro Learning",
    description: "A beginning beyond the marks. A free Home Leadership Kit with 12 simple at-home activities for children aged 5 to 14.",
    images: [{ url: "/images/share/og-kyro-learning.png", width: 1200, height: 630, alt: "Kyro Learning: a beginning beyond the marks. Free Home Leadership Kit for ages 5 to 14." }],
  },
  twitter: { card: "summary_large_image", images: ["/images/share/og-kyro-learning.png"] },
  icons: {
    icon: [{ url: publicPath("/icon.svg"), type: "image/svg+xml" }, { url: publicPath("/favicon.ico"), sizes: "16x16 32x32 48x48", type: "image/x-icon" }],
    apple: [{ url: publicPath("/apple-icon.png"), sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${editorial.variable} ${body.variable}`}>
    
<head>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TCH3MJZH"></script>
  <script dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    `
  }} />
</head>
<body><KitAccessProvider><a href="#main-content" className="skip-link">Skip to content</a><SiteHeader /><main id="main-content" tabIndex={-1}>{children}</main><SiteFooter /></KitAccessProvider></body></html>;
}
