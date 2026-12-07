import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/newsreader";
import "./globals.css";
import "./places.css";
import "./card-art.css";
import "./plates.css";
import { PageGround } from "@/components/PageGround";
import { Sounds } from "@/components/Sounds";

// Fonts ship with the build (no Google Fonts request at runtime): Geist and Geist Mono from the geist package,
// Newsreader from Fontsource. places.css maps them into --font-sans, --font-mono and --font-serif.
const geist = GeistSans;

export const metadata: Metadata = {
  metadataBase: new URL("https://eeyernng.com"),
  title: "Ee Yern Ng",
  description:
    "Product designer in Sydney. I make complicated products feel simple, and I build what I design.",
  openGraph: {
    title: "Ee Yern Ng",
    description: "Product designer in Sydney. Design systems, payments and health claiming, and I build what I design.",
    url: "https://eeyernng.com",
    siteName: "Ee Yern Ng",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E9E8E4" },
    { media: "(prefers-color-scheme: dark)", color: "#161718" },
  ],
};

// Runs before paint so a saved theme never flashes. Kept tiny and dependency-free on purpose.
const themeInit = `(function(){try{var t=localStorage.getItem('eyn-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}document.documentElement.classList.add('js')})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <PageGround />
        <Sounds />
        {children}
      </body>
    </html>
  );
}
