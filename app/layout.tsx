import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://derekensign.com"),
  title: "Derek Ensign | Full-Stack Developer, Austin",
  description:
    "Built with you, not just for you. Web apps, dashboards and AI tools made with the people who will use them. Derek Ensign, full-stack developer in Austin, Texas.",
  openGraph: {
    title: "Derek Ensign | Full-Stack Developer, Austin",
    description:
      "Built with you, not just for you. Web apps, dashboards and AI tools made with the people who will use them.",
    type: "website",
    url: "https://derekensign.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Derek Ensign | Full-Stack Developer, Austin",
    description:
      "Built with you, not just for you. Web apps, dashboards and AI tools made with the people who will use them.",
  },
};

/**
 * Applies a saved theme choice before first paint so a dark-mode visitor never sees a white flash.
 * With nothing saved, site.css follows the OS preference.
 */
const applySavedTheme =
  "(function(){try{var t=localStorage.getItem('da-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t)}}catch(e){}})();";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
