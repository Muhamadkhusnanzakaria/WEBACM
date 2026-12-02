import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display, Geist_Mono } from "next/font/google";
import { company } from "@/data/company";
import { navLinks } from "@/data/navigation";
import { getArticles, getProjects } from "@/lib/content";
import { indexingAllowed, siteUrl } from "@/lib/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/animations/SmoothScroll";
import CustomCursor from "@/components/animations/CustomCursor";
import "./globals.css";
import { getSiteSettings } from "@/lib/site-settings";

const manrope = Manrope({
  variable: "--font-manrope",
  weight: "400",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  const defaultTitle =
    settings.seo.title || `${settings.name} | ${settings.tagline}`;

  const description = settings.seo.description || settings.description;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: defaultTitle,
      template: `%s | ${settings.name}`,
    },
    description,
    openGraph: {
      type: "website",
      siteName: settings.name,
      title: defaultTitle,
      description,
      locale: "id_ID",
      url: siteUrl,
      images: settings.seo.image ? [settings.seo.image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description,
      images: settings.seo.image ? [settings.seo.image] : undefined,
    },
    robots: indexingAllowed
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [projects, articles, siteCompany] = await Promise.all([
    getProjects(),
    getArticles(),
    getSiteSettings(),
  ]);

  // Works dan Insights hanya tampil di menu jika sudah ada konten asli
  const links = navLinks.filter((link) => {
    if (link.href === "/works") return projects.length > 0;
    if (link.href === "/insights") return articles.length > 0;
    return true;
  });

  return (
    <html
      lang="id"
      className={`${manrope.variable} ${playfairDisplay.variable} ${geistMono.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:text-charcoal"
        >
          Lewati ke konten utama
        </a>
        <Navbar links={links} />
        <SmoothScroll />
        <CustomCursor />
        {children}
        <Footer links={links} siteCompany={siteCompany} />
      </body>
    </html>
  );
}
