// Root layout: wraps every page in the site. This is where the <html> and
// <body> tags live, where the fonts and Header/Footer are set up once for
// all pages, and where the default page title / description / social
// preview text (metadata below) comes from.
import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist_Mono, Inter, Source_Serif_4 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import ProgressBar from "@/components/ProgressBar";
import { HOME_TITLE } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import "./globals.css";

// next/font/google downloads and self-hosts these fonts at build time, so
// the browser doesn't have to fetch them from Google separately.
// Inter and Source Serif 4 are still used by the standalone /work and
// /projects pages, which keep their original look.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

// Display/body font for the Header (site-wide) and the homepage
// (components/home/*) — see --font-display in globals.css.
const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

// Mono font for the Header's and homepage's small uppercase labels and meta
// text (eyebrows, stat captions, resume dates) — see --font-mono below.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// `metadata` here is the SITE-WIDE default (page title, description, and
// what shows up when this link is shared on LinkedIn/Twitter/etc). Each page
// sets its own through pageMetadata() in lib/metadata.ts.
export const metadata: Metadata = {
  // metadataBase turns relative paths (canonical URLs, preview images) into
  // full https://samantharodrigo.com/... URLs.
  metadataBase: new URL(SITE.url),
  title: HOME_TITLE,
  description: SITE.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceSerif.variable} ${bricolageGrotesque.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-ink px-5 py-3 font-display font-bold text-sun focus:translate-y-0"
        >
          Skip to content
        </a>
        <ProgressBar />
        <Cursor />
        <Header />
        {/* `children` is whichever page.tsx matches the current URL
            (app/page.tsx for "/", app/about/page.tsx for "/about", etc). */}
        <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
