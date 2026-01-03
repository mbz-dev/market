import type { Metadata } from "next";
import "./globals.css";
import "react-loading-skeleton/dist/skeleton.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: {
    default: "نرخ دلار و طلا",
    template: "%s | نرخ ارز و طلا",
  },
  description:
    "نمایش لحظه‌ای قیمت دلار، طلا و ارزهای دیگر با تم دارک و ریسپانسیو",
  keywords: ["دلار", "طلا", "نرخ ارز", "ریال", "بازار آزاد"],
  authors: [{ name: "تیم سایت نرخ دلار", url: "https://yourwebsite.com" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "نرخ دلار و طلا",
    description:
      "نمایش لحظه‌ای قیمت دلار، طلا و ارزهای دیگر با تم دارک و ریسپانسیو",
    url: "https://yourwebsite.com",
    siteName: "نرخ دلار و طلا",
    type: "website",
    locale: "fa_IR",
  },
  twitter: {
    card: "summary_large_image",
    title: "نرخ دلار و طلا",
    description:
      "نمایش لحظه‌ای قیمت دلار، طلا و ارزهای دیگر با تم دارک و ریسپانسیو",
    creator: "@YourTwitter",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
