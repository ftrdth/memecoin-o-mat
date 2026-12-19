import "@/styles/globals.css";

import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { cn } from "cn";
import type { Metadata, Viewport } from "next";
import { Gabarito, Geist_Mono } from "next/font/google";
import { ConnectProvider } from "@/components/providers/connect";
import { ConvexProvider } from "@/components/providers/convex";
import { VoteSidebarProvider } from "@/components/providers/sidebar";
import { ThemeProvider } from "@/components/providers/theme";
import { UserProvider } from "@/components/providers/user";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { META_THEME_COLORS, siteConfig } from "@/lib/config";
import { Footer } from "./_components/footer";
import { Header } from "./_components/header";
import { Main } from ".//_components/main";
import { VoteChatSidebar } from "./_components/sidebar";

const fontSans = Gabarito({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: META_THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: META_THEME_COLORS.dark },
  ],
};

export const metadata: Metadata = {
  alternates: {
    canonical: "./",
  },
  appleWebApp: {
    capable: true,
    title: siteConfig.name,
  },
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  category: "entertainment",
  creator: siteConfig.name,
  description: siteConfig.meta.description,
  icons: {
    apple: {
      sizes: "180x180",
      type: "image/png",
      url: "/icons/apple-icon-180.png",
    },
    icon: {
      sizes: "196x196",
      type: "image/png",
      url: "/icons/favicon-196.png",
    },
  },
  keywords: [siteConfig.name],
  manifest: "/manifest.webmanifest",
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    images: [
      {
        alt: siteConfig.name,
        type: "image/png",
        url: siteConfig.ogImage,
        height: 630,
        width: 1200,
      },
    ],
  },
  publisher: siteConfig.name,
  robots: {
    follow: true,
    googleBot: {
      follow: true,
      index: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    index: true,
  },
  title: {
    default: siteConfig.meta.title,
    template: `%s • ${siteConfig.name}`,
  },
  twitter: {
    card: "summary",
    creator: siteConfig.twitter.creator,
    site: siteConfig.twitter.site,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={cn(fontSans.variable, fontMono.variable, "h-full antialiased")}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <link href="/llms.txt" rel="describedby" />
      </head>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <ConvexProvider>
            <UserProvider>
              <ConnectProvider>
                <TooltipProvider>
                  <SidebarProvider defaultOpen={false}>
                    <VoteSidebarProvider>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <Header />
                        <Main>{children}</Main>
                        <Footer />
                      </div>
                      <VoteChatSidebar />
                      <Toaster />
                    </VoteSidebarProvider>
                  </SidebarProvider>
                </TooltipProvider>
              </ConnectProvider>
            </UserProvider>
          </ConvexProvider>
        </ThemeProvider>
        <VercelAnalytics />
      </body>
    </html>
  );
}
