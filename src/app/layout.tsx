import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://shoraya-raj.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Shoraya Raj | Senior QA Engineer | SDET | Playwright · Selenium · AI-Assisted Testing",
    template: "%s | Shoraya Raj",
  },
  description:
    "Portfolio of Shoraya Raj — Senior QA Engineer / SDET with 7 years (6.3 in automation, 2 in Playwright) across Fintech, Conference Management, iGaming, and E-commerce. Expert in Selenium, Playwright, Rest Assured, TestNG, Jenkins CI/CD, and GitHub Copilot-assisted testing.",
  keywords: [
    "Shoraya Raj",
    "Senior QA Engineer",
    "SDET",
    "QA Automation",
    "Selenium WebDriver",
    "Playwright",
    "TestNG",
    "Page Object Model",
    "Rest Assured",
    "Postman",
    "Core Java",
    "JavaScript",
    "SQL",
    "MySQL",
    "Jenkins CI/CD",
    "Maven",
    "Git",
    "JIRA",
    "GitHub Copilot",
    "AI-Assisted Testing",
    "Manual Testing",
    "API Testing",
    "UI Automation",
    "Regression Testing",
    "Integration Testing",
    "Fintech",
    "Conference Management",
    "iGaming",
    "E-commerce",
    "Gartner",
    "Iris Software",
    "Delhi",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Shoraya Raj | Senior QA Engineer | SDET",
    description:
      "Portfolio of Shoraya Raj — 7 years in Selenium, Playwright, Rest Assured, Jenkins CI/CD, and GitHub Copilot-assisted testing across Fintech, Conference, iGaming, and E-commerce.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Shoraya Raj | Senior QA Engineer | SDET",
    description:
      "Portfolio of Shoraya Raj — Playwright, Selenium, Rest Assured, and AI-assisted testing.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Senior QA Engineer / SDET",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sathyabama University, Chennai",
  },
  knowsAbout: [
    "Software Testing",
    "QA Automation",
    "Selenium WebDriver",
    "Playwright",
    "TestNG",
    "Rest Assured",
    "API Testing",
    "Manual Testing",
    "Page Object Model",
    "Jenkins CI/CD",
    "GitHub Copilot",
    "AI-Assisted Testing",
    "Fintech",
    "Conference Management",
    "iGaming",
    "E-commerce",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
