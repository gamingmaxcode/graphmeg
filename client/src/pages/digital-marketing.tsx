import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Footer from "@/components/footer";
import type { Product } from "@shared/schema";

export default function DigitalMarketing() {
  const [sortBy, setSortBy] = useState<"name" | "price">("name");

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Filter products for digital marketing category
  const digitalMarketingProducts = products?.filter(product => 
    product.name.toLowerCase().includes("instagram") ||
    product.name.toLowerCase().includes("feed") ||
    product.name.toLowerCase().includes("digital") ||
    product.name.toLowerCase().includes("sosial") ||
    product.name.toLowerCase().includes("media") ||
    product.name.toLowerCase().includes("content")
  ) || [];

  const sortedProducts = [...digitalMarketingProducts].sort((a, b) => {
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

  return (
    <div className="min-h-screen bg-brand-white">
      {/* Header */}
      <div className="bg-brand-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-brand-black mb-4">Digital Marketing</h1>
            <p className="text-brand-grey text-lg max-w-3xl mx-auto leading-relaxed">
              Tingkatkan presence digital bisnis Anda dengan strategi dan konten yang tepat sasaran. 
              Dari desain feed Instagram hingga strategi content marketing, kami siap mengembangkan brand Anda di dunia digital.
            </p>
          </div>

          {/* Services Overview */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Social Media Design</h3>
              <p className="text-brand-grey text-sm">Desain feed Instagram yang konsisten dan engaging untuk membangun brand awareness</p>
            </div>
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Content Strategy</h3>
              <p className="text-brand-grey text-sm">Strategi konten yang tepat sasaran untuk meningkatkan engagement dan conversion</p>
            </div>
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Campaign Management</h3>
              <p className="text-brand-grey text-sm">Pengelolaan campaign digital yang terintegrasi untuk hasil maksimal</p>
            </div>
          </div>

          {/* Digital Marketing Benefits */}
          <div className="mb-16 p-8 bg-gray-50 rounded-lg">
            <h2 className="text-2xl font-semibold text-brand-black text-center mb-8">Mengapa Digital Marketing Penting?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-black mb-2">87%</div>
                <p className="text-brand-grey text-sm">Konsumen penelusuran online sebelum pembelian</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-black mb-2">4.8B</div>
                <p className="text-brand-grey text-sm">Pengguna media sosial aktif di seluruh dunia</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-black mb-2">70%</div>
                <p className="text-brand-grey text-sm">ROI lebih tinggi dibanding traditional marketing</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-black mb-2">24/7</div>
                <p className="text-brand-grey text-sm">Availability untuk menjangkau customer</p>
              </div>
            </div>
          </div>

          {/* Filter & Sort */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h2 className="text-2xl font-semibold text-brand-black">
              Layanan Digital Marketing ({digitalMarketingProducts.length})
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

          {digitalMarketingProducts.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <p className="text-brand-grey">Segera hadir! Layanan digital marketing sedang dalam pengembangan.</p>
            </div>
          )}

          {/* Coming Soon Services */}
          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-brand-black text-center mb-8">Layanan Digital Marketing Segera Hadir</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 border border-brand-border rounded-lg bg-gray-50">
                <h3 className="text-lg font-semibold text-brand-black mb-2">Social Media Management</h3>
                <p className="text-brand-grey text-sm mb-4">Pengelolaan akun media sosial lengkap dengan content calendar dan engagement strategy</p>
                <span className="text-xs bg-brand-black text-brand-white px-3 py-1 rounded-full">Coming Soon</span>
              </div>
              <div className="p-6 border border-brand-border rounded-lg bg-gray-50">
                <h3 className="text-lg font-semibold text-brand-black mb-2">SEO & SEM</h3>
                <p className="text-brand-grey text-sm mb-4">Optimasi website untuk search engine dan pengelolaan iklan Google Ads yang efektif</p>
                <span className="text-xs bg-brand-black text-brand-white px-3 py-1 rounded-full">Coming Soon</span>
              </div>
              <div className="p-6 border border-brand-border rounded-lg bg-gray-50">
                <h3 className="text-lg font-semibold text-brand-black mb-2">Email Marketing</h3>
                <p className="text-brand-grey text-sm mb-4">Campaign email marketing yang personal dan automated untuk nurturing leads</p>
                <span className="text-xs bg-brand-black text-brand-white px-3 py-1 rounded-full">Coming Soon</span>
              </div>
              <div className="p-6 border border-brand-border rounded-lg bg-gray-50">
                <h3 className="text-lg font-semibold text-brand-black mb-2">Influencer Marketing</h3>
                <p className="text-brand-grey text-sm mb-4">Kolaborasi dengan influencer yang tepat untuk memperluas jangkauan brand</p>
                <span className="text-xs bg-brand-black text-brand-white px-3 py-1 rounded-full">Coming Soon</span>
              </div>
              <div className="p-6 border border-brand-border rounded-lg bg-gray-50">
                <h3 className="text-lg font-semibold text-brand-black mb-2">Analytics & Reporting</h3>
                <p className="text-brand-grey text-sm mb-4">Analisis mendalam performa digital campaign dengan laporan komprehensif</p>
                <span className="text-xs bg-brand-black text-brand-white px-3 py-1 rounded-full">Coming Soon</span>
              </div>
              <div className="p-6 border border-brand-border rounded-lg bg-gray-50">
                <h3 className="text-lg font-semibold text-brand-black mb-2">Video Content</h3>
                <p className="text-brand-grey text-sm mb-4">Produksi konten video untuk social media dan campaign digital marketing</p>
                <span className="text-xs bg-brand-black text-brand-white px-3 py-1 rounded-full">Coming Soon</span>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center p-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg">
            <h2 className="text-3xl font-bold mb-4">
              Siap Dominasi Digital?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Era digital menuntut strategi yang tepat. Mari diskusikan bagaimana digital marketing 
              dapat mengakselerasi pertumbuhan bisnis Anda di dunia online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6281347777683"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors"
                data-testid="link-digital-marketing-whatsapp"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Konsultasi Digital Strategy
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-blue-300 text-blue-100 rounded-lg hover:bg-blue-700 transition-colors"
                data-testid="link-contact-digital-marketing"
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