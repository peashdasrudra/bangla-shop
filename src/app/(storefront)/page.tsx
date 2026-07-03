import { HomePage } from "@/components/marketing/HomePage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BanglaShop — Premium Online Shopping in Bangladesh",
  description: "Bangladesh's premium online shopping destination. Shop fashion, electronics, beauty, and more with bKash, Nagad, COD, and free shipping on orders above ৳2,000.",
  openGraph: {
    title: "BanglaShop — Premium Online Shopping in Bangladesh",
    description: "Bangladesh's premium online shopping destination. Trusted brands, fast delivery, secure payments.",
    type: "website",
    locale: "en_BD",
  },
};

export default function Home() {
  return <HomePage />;
}
