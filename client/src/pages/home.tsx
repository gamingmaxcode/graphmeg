import Header from "@/components/header";
import Hero from "@/components/hero";
import FlashSale from "@/components/flash-sale";
import ProductGrid from "@/components/product-grid";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function Home() {
  const structured_data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Graphmeg - Jasa Desain Grafis dan Percetakan Profesional",
    "description": "Layanan desain grafis dan percetakan profesional untuk kebutuhan bisnis Anda. Logo, brosur, banner, kartu nama, dan branding lengkap dengan harga terjangkau.",
    "url": "https://graphmeg.co",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "Graphmeg",
      "description": "Jasa desain grafis dan percetakan profesional",
      "telephone": "+6281347777683",
      "url": "https://graphmeg.co",
      "sameAs": [
        "https://instagram.com/graphmeg.co",
        "https://shopee.co.id/graphmeg.co"
      ],
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "ID"
      }
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://graphmeg.co"
        }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg">
      <SEOHead
        title="Graphmeg - Jasa Desain Grafis dan Percetakan Profesional | Make your ideas become true"
        description="Graphmeg menyediakan jasa desain grafis profesional dan percetakan berkualitas tinggi. Layanan logo, brosur, banner, kartu nama, dan branding lengkap dengan harga terjangkau. Hubungi kami sekarang!"
        keywords="jasa desain grafis, percetakan, logo design, brosur, banner, kartu nama, branding, printing, graphic design Indonesia, jasa cetak, desain profesional"
        structured_data={structured_data}
      />
      <Header />
      <Hero />
      <FlashSale />
      <ProductGrid />
      <Footer />
    </div>
  );
}
