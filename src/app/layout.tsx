import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme/ThemeProvider";
import { CartProvider } from "@/lib/store/cart";
import { WishlistProvider } from "@/lib/store/wishlist";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BanglaShop — Premium Online Shopping in Bangladesh",
    template: "%s | BanglaShop",
  },
  description: "Bangladesh's premium online shopping destination. Shop fashion, electronics, beauty, and more. Free shipping, bKash/Nagad/COD, and same-day delivery in Dhaka.",
  keywords: ["online shopping", "bangladesh", "e-commerce", "fashion", "electronics", "bkash", "nagad", "cod"],
  authors: [{ name: "BanglaShop" }],
  openGraph: {
    type: "website",
    locale: "en_BD",
    siteName: "BanglaShop",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
              <ThemeSwitcher />
            </WishlistProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
