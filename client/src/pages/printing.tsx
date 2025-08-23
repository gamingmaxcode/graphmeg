import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";
import type { Product } from "@shared/schema";

export default function Printing() {
  const [sortBy, setSortBy] = useState<"name" | "price">("name");

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Filter products for printing category
  const printingProducts = products?.filter(product => 
    product.category === "printing" || 
    product.name.toLowerCase().includes("cetak") ||
    product.name.toLowerCase().includes("banner") ||
    product.name.toLowerCase().includes("brosur") ||
    product.name.toLowerCase().includes("kartu nama") ||
    product.name.toLowerCase().includes("stiker")
  ) || [];

  const sortedProducts = [...printingProducts].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    return a.price - b.price;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleWhatsAppOrder = (product: Product) => {
    const message = `Halo, saya tertarik dengan layanan *${product.name}* (${formatPrice(product.price)}). Bisakah Anda memberikan informasi lebih detail?`;
    const whatsappUrl = `https://wa.me/${product.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleShopeeOrder = (product: Product) => {
    if (product.shopeeLink) {
      window.open(product.shopeeLink, '_blank');
    }
  };

  const structured_data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Jasa Percetakan Berkualitas Tinggi",
    "description": "Layanan percetakan professional untuk brosur, banner, kartu nama, stiker dan materi promosi bisnis lainnya.",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Graphmeg",
      "url": "https://graphmeg.co"
    },
    "areaServed": "Indonesia",
    "serviceType": "Printing Services"
  };

  return (
    <div className="min-h-screen bg-brand-white">
      <SEOHead
        title="Jasa Percetakan Berkualitas Tinggi - Brosur, Banner, Kartu Nama | Graphmeg"
        description="Layanan percetakan profesional dengan bahan premium. Cetak brosur, banner, kartu nama, stiker dan materi promosi lainnya dengan kualitas terbaik."
        keywords="jasa percetakan, cetak brosur, banner printing, kartu nama, stiker custom, percetakan digital indonesia"
        url="https://graphmeg.co/printing"
        structured_data={structured_data}
      />
      {/* Header */}
      <div className="bg-brand-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-brand-black mb-4">Jasa Percetakan</h1>
            <p className="text-brand-grey text-lg max-w-3xl mx-auto leading-relaxed">
              Layanan percetakan berkualitas tinggi dengan teknologi modern dan bahan premium. 
              Dari kebutuhan promosi bisnis hingga materi branding, kami siap mencetak impian Anda menjadi kenyataan.
            </p>
          </div>

          {/* Services Overview */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Materi Promosi</h3>
              <p className="text-brand-grey text-sm">Brosur, flyer, dan katalog berkualitas tinggi untuk promosi bisnis yang efektif</p>
            </div>
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Outdoor Signage</h3>
              <p className="text-brand-grey text-sm">Banner outdoor, spanduk, dan signage tahan cuaca untuk promosi skala besar</p>
            </div>
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Stationery</h3>
              <p className="text-brand-grey text-sm">Kartu nama, kop surat, dan stationery premium untuk profesionalitas bisnis</p>
            </div>
          </div>

          {/* Filter & Sort */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h2 className="text-2xl font-semibold text-brand-black">
              Layanan Percetakan ({printingProducts.length})
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-brand-grey text-sm">Urutkan:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "name" | "price")}
                className="border border-brand-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-black"
                data-testid="select-sort"
              >
                <option value="name">Nama A-Z</option>
                <option value="price">Harga Terendah</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="border border-brand-border rounded-lg p-6">
                  <Skeleton className="w-full h-48 mb-4" />
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <Skeleton className="h-6 w-1/2 mb-4" />
                  <div className="flex gap-2">
                    <Skeleton className="h-10 flex-1" />
                    <Skeleton className="h-10 flex-1" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-brand-white border border-brand-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  data-testid={`product-card-${product.id}`}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      data-testid={`product-image-${product.id}`}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-brand-black mb-2" data-testid={`product-name-${product.id}`}>
                      {product.name}
                    </h3>
                    <p className="text-brand-grey text-sm mb-4 line-clamp-3" data-testid={`product-description-${product.id}`}>
                      {product.description}
                    </p>
                    <div className="text-2xl font-bold text-brand-black mb-4" data-testid={`product-price-${product.id}`}>
                      {formatPrice(product.price)}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleWhatsAppOrder(product)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        data-testid={`button-whatsapp-${product.id}`}
                      >
                        WhatsApp
                      </Button>
                      <Button
                        onClick={() => handleShopeeOrder(product)}
                        variant="outline"
                        className="flex-1 border-orange-500 text-orange-500 hover:bg-orange-50"
                        data-testid={`button-shopee-${product.id}`}
                      >
                        Shopee
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {printingProducts.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <p className="text-brand-grey">Belum ada layanan percetakan yang tersedia saat ini.</p>
            </div>
          )}

          {/* Material & Quality Info */}
          <div className="mt-16 grid lg:grid-cols-2 gap-8">
            <div className="p-8 bg-gray-50 rounded-lg">
              <h3 className="text-2xl font-semibold text-brand-black mb-4">Bahan Premium</h3>
              <ul className="space-y-3 text-brand-grey">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-brand-black rounded-full mr-3"></span>
                  Art Paper 230gsm - 310gsm untuk hasil cetak berkualitas tinggi
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-brand-black rounded-full mr-3"></span>
                  Vinyl Premium waterproof untuk outdoor signage
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-brand-black rounded-full mr-3"></span>
                  Flexi China dan Korea untuk banner tahan cuaca
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-brand-black rounded-full mr-3"></span>
                  Kertas Linen untuk kartu nama eksklusif
                </li>
              </ul>
            </div>
            <div className="p-8 bg-gray-50 rounded-lg">
              <h3 className="text-2xl font-semibold text-brand-black mb-4">Finishing Options</h3>
              <ul className="space-y-3 text-brand-grey">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-brand-black rounded-full mr-3"></span>
                  Laminasi Doff/Glossy untuk perlindungan ekstra
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-brand-black rounded-full mr-3"></span>
                  UV Spot untuk efek kilap pada area tertentu
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-brand-black rounded-full mr-3"></span>
                  Emboss/Deboss untuk tekstur premium
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-brand-black rounded-full mr-3"></span>
                  Die Cut untuk bentuk custom sesuai desain
                </li>
              </ul>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center p-12 bg-gray-50 rounded-lg">
            <h2 className="text-3xl font-bold text-brand-black mb-4">
              Butuh Solusi Percetakan Khusus?
            </h2>
            <p className="text-brand-grey text-lg mb-8 max-w-2xl mx-auto">
              Punya kebutuhan percetakan dalam jumlah besar atau spesifikasi khusus? 
              Tim production kami siap memberikan solusi terbaik dengan harga kompetitif.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6281347777683"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-black text-brand-white rounded-lg hover:bg-gray-800 transition-colors"
                data-testid="link-custom-printing-whatsapp"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Request Quotation
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-brand-border text-brand-black rounded-lg hover:bg-gray-50 transition-colors"
                data-testid="link-contact-printing"
              >
                Form Konsultasi
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}