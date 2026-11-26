import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import WebVitalsReporter from "@/components/WebVitalsReporter";
import { profile } from "@/data/contact";
import "./globals.css";

const siteUrl = profile.portfolio;
const siteTitle = `${profile.name} | ${profile.title}`;
const siteDescription = profile.summary;

const themeScript = `(function(){var theme="light";try{var saved=localStorage.getItem("portfolio-theme");if(saved==="light"||saved==="dark")theme=saved}catch(error){}document.documentElement.setAttribute("data-theme",theme);document.documentElement.style.colorScheme=theme})()`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Muhammad Ahmad", url: siteUrl }],
  creator: "Muhammad Ahmad",
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Muhammad Ahmad",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profile.summary,
  url: siteUrl,
  image: `${siteUrl}/og-image.jpg`,
  email: `mailto:${profile.email}`,
  sameAs: [
    profile.linkedin,
    profile.github,
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Multan",
    addressRegion: "Punjab",
    addressCountry: "Pakistan",
  },
  knowsAbout: [
    "Flutter",
    "Dart",
    "Mobile Application Development",
    "Android Development",
    "iOS Development",
    "BLoC",
    "Cubit",
    "GetX",
    "Clean Architecture",
    "REST APIs",
    "Firebase",
    "Supabase",
    "SQLite",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Bulk Bytes",
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="flex min-h-full flex-col pt-16">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Skip to content
        </a>
        <WebVitalsReporter />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
