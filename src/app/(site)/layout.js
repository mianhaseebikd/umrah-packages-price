import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import SiteProviders from "@/components/providers/SiteProviders";

export default function SiteLayout({ children }) {
  return (
    <SiteProviders>
      <ScrollToTop />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </SiteProviders>
  );
}
