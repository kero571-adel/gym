import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Titan Fitness Club - Premium Gym & Fitness Training",
  description: "Transform your body with Titan Fitness Club. Premium gym membership, elite trainers, personalized programs, and a motivating community. Start your fitness journey today!",
  keywords: "gym, fitness, training, workout, personal trainer, fitness club, CrossFit, yoga, HIIT",
  authors: [{ name: "Titan Fitness Club" }],
  creator: "Titan Fitness Club",
  publisher: "Titan Fitness Club",
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://titanfitness.com",
    siteName: "Titan Fitness Club",
    title: "Titan Fitness Club - Premium Gym & Fitness Training",
    description: "Transform your body with Titan Fitness Club. Elite trainers, personalized programs, and a powerful community.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Titan Fitness Club",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Titan Fitness Club - Premium Gym & Fitness Training",
    description: "Transform your body with elite trainers and personalized programs",
    images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=630&fit=crop"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  canonical: "https://titanfitness.com",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <link rel="icon" href="/favicon.ico" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Titan Fitness Club",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
            description: "Premium gym and fitness club with elite trainers and personalized programs",
            address: {
              "@type": "PostalAddress",
              streetAddress: "123 Fitness Avenue",
              addressLocality: "New York",
              addressRegion: "NY",
              postalCode: "10001",
              addressCountry: "US",
            },
            telephone: "+1-555-TITAN-FIT",
            url: "https://titanfitness.com",
            sameAs: [
              "https://www.facebook.com/titanfitness",
              "https://www.instagram.com/titanfitness",
              "https://www.twitter.com/titanfitness",
            ],
            priceRange: "$$",
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "06:00",
              closes: "22:00",
            },
          })}
        </script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <AuthProvider>
          <Navbar />
          <main className="pt-16">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
