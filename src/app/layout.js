import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "UmrahPackagePrice.pk | Umrah Package Prices in Pakistan",
  description:
    "Browse Umrah packages from Pakistan by month, duration and departure city — hotels, flights and clear per-person prices.",
  metadataBase: new URL("https://umrahpackageprice.pk"),
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-full flex-col bg-white font-sans text-text"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
