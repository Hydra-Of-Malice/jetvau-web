import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { AuthProvider } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ACCOUNTS_ENABLED, SITE_URL } from "@/lib/constants";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Inter has no Devanagari glyphs, so Hindi text falls back to this font
const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hindi",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Best Drone Training in India | Jabalpur | JetVau Aerospace",
  description: "Learn drone operations at a Govt (DGCA) authorized training center in Jabalpur, Madhya Pradesh. Remote Pilot Certificate (RPC), agriculture drone, FPV and drone building courses. जबलपुर में ड्रोन ट्रेनिंग।",
  keywords: [
    "Best drone training in India",
    "Drone Training Jabalpur",
    "Remote Pilot License India",
    "Remote Pilot Certificate RPC",
    "Drone Course Madhya Pradesh",
    "DGCA Drone Training",
    "Agriculture drone training",
    "FPV drone training",
    "भारत में सबसे अच्छी ड्रोन ट्रेनिंग",
    "जबलपुर में ड्रोन ट्रेनिंग",
    "ड्रोन पायलट कोर्स",
    "ड्रोन उड़ाना सीखें",
    "रिमोट पायलट सर्टिफिकेट",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    title: "JetVau Aerospace - Drone Training Institute",
    description: "A Govt (DGCA) authorized drone training center in Jabalpur. Start your career as a certified drone pilot.",
    siteName: "JetVau Aerospace",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "JetVau Aerospace logo" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${notoDevanagari.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <LanguageProvider>
          <AuthProvider>
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <FloatingContact />
            <Footer />
          </AuthProvider>
        </LanguageProvider>
        {/* Razorpay checkout is only needed when someone enrolls, so it loads after the page is interactive */}
        {ACCOUNTS_ENABLED && <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
