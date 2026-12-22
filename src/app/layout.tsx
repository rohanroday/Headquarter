import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Pinyon_Script } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });
const pinyon = Pinyon_Script({ variable: "--font-pinyon", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Headquarter | Media house in Gangtok, Sikkim",
    template: "%s | Headquarter",
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: `Headquarter: ${site.tagline}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#161316", colorScheme: "dark" };

// Entrance styles only apply when JavaScript runs. If the app hasn't started after 6 seconds, everything is shown.
const motionScript = `(function(c){c.add("js");setTimeout(function(){c.contains("go")||c.remove("js")},6000)})(document.documentElement.classList)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${hanken.variable} ${pinyon.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
