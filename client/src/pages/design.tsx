import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";
import type { Product } from "@shared/schema";

export default function Design() {
  const [sortBy, setSortBy] = useState<"name" | "price">("name");

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Filter products for design category
  const designProducts = products?.filter(product => 
    product.category === "design" || 
    product.name.toLowerCase().includes("desain") ||
    product.name.toLowerCase().includes("logo") ||
    product.name.toLowerCase().includes("branding") ||
    product.name.toLowerCase().includes("poster") ||
    product.name.toLowerCase().includes("instagram")
  ) || [];

  const sortedProducts = [...designProducts].sort((a, b) => {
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
    "name": "Jasa Desain Grafis Profesional",
    "description": "Layanan desain grafis profesional termasuk logo, poster, branding, dan feed social media untuk kebutuhan bisnis Anda.",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Graphmeg",
      "url": "https://graphmeg.co"
    },
    "areaServed": "Indonesia",
    "serviceType": "Graphic Design Services"
  };

  return (
    <div className="min-h-screen bg-brand-white">
      <SEOHead
        title="Jasa Desain Grafis Profesional - Logo, Poster, Branding | Graphmeg"
        description="Layanan desain grafis profesional untuk bisnis Anda. Desain logo, poster, branding, dan konten social media dengan kualitas tinggi dan harga terjangkau."
        keywords="jasa desain grafis, desain logo, poster design, branding, desain feed instagram, graphic design indonesia"
        url="https://graphmeg.co/design"
        structured_data={structured_data}
      />
      {/* Header */}
      <div className="bg-brand-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-brand-black mb-4">Jasa Desain Grafis</h1>
            <p className="text-brand-grey text-lg max-w-3xl mx-auto leading-relaxed">
              Ciptakan identitas visual yang kuat untuk bisnis Anda dengan layanan desain grafis profesional. 
              Dari logo yang memorable hingga materi promosi yang menarik, kami siap mewujudkan ide kreatif Anda.
            </p>
          </div>

          {/* Services Overview */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Logo & Branding</h3>
              <p className="text-brand-grey text-sm">Desain logo profesional dan identitas brand yang memorable untuk bisnis Anda</p>
            </div>
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Materi Promosi</h3>
              <p className="text-brand-grey text-sm">Poster, banner, dan materi promosi yang eye-catching untuk marketing campaign</p>
            </div>
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Konten Digital</h3>
              <p className="text-brand-grey text-sm">Desain feed Instagram dan konten digital yang engaging untuk media sosial</p>
            </div>
          </div>

          {/* Filter & Sort */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h2 className="text-2xl font-semibold text-brand-black">
              Layanan Desain Grafis ({designProducts.length})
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

          {designProducts.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <p className="text-brand-grey">Belum ada layanan desain grafis yang tersedia saat ini.</p>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-16 text-center p-12 bg-gray-50 rounded-lg">
            <h2 className="text-3xl font-bold text-brand-black mb-4">
              Butuh Desain Custom?
            </h2>
            <p className="text-brand-grey text-lg mb-8 max-w-2xl mx-auto">
              Tidak menemukan layanan yang Anda cari? Tim desainer kami siap membantu mewujudkan 
              ide kreatif Anda dengan solusi desain yang disesuaikan dengan kebutuhan bisnis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6281347777683"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-black text-brand-white rounded-lg hover:bg-gray-800 transition-colors"
                data-testid="link-custom-design-whatsapp"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Konsultasi Gratis
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-brand-border text-brand-black rounded-lg hover:bg-gray-50 transition-colors"
                data-testid="link-contact-design"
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