import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Providers } from "@/components/Providers";
import { site } from "@/content/site";
import { RESULT_HASH } from "@/results";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    locale: "en_IN",
    ...(siteUrl ? { images: [`${basePath}/og.jpg`] } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#063528",
  width: "device-width",
  initialScale: 1,
};

// The site opens in the light theme. Dark is used only when the visitor picked it with the
// toggle before. Runs before first paint so a saved dark theme never flashes light.
// A visitor who came to check a result also skips the welcome poster (see Preloader.tsx).
const themeScript = `(function(){var d=document.documentElement;try{d.dataset.theme=localStorage.getItem('rgo-theme')==='dark'?'dark':'light'}catch(e){d.dataset.theme='light'}if(location.hash==='${RESULT_HASH}')d.dataset.preloader='skip'})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${manrope.variable} ${fraunces.variable} antialiased`}
    >
      <head>
        {/* Browser extensions add their own scripts to <head> before React starts, and React can
            then compare this one against theirs. The script has already run, so stay quiet. */}
        <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Without JavaScript nothing animates in, so show everything straight away (and no
            welcome poster, which needs JavaScript to lift). */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important;height:auto!important}.preloader{display:none}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
