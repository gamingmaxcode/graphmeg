import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Footer from "@/components/footer";
import type { Product } from "@shared/schema";

export default function Branding() {
  const [sortBy, setSortBy] = useState<"name" | "price">("name");

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Filter products for branding category
  const brandingProducts = products?.filter(product => 
    product.name.toLowerCase().includes("branding") ||
    product.name.toLowerCase().includes("brand") ||
    product.name.toLowerCase().includes("logo") ||
    product.name.toLowerCase().includes("identitas") ||
    product.name.toLowerCase().includes("paket")
  ) || [];

  const sortedProducts = [...brandingProducts].sort((a, b) => {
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
            <h1 className="text-4xl font-bold text-brand-black mb-4">Jasa Branding</h1>
            <p className="text-brand-grey text-lg max-w-3xl mx-auto leading-relaxed">
              Bangun identitas brand yang kuat dan memorable untuk bisnis Anda. Dari konsep hingga implementasi, 
              kami siap membantu menciptakan brand identity yang autentik dan berkesan di hati konsumen.
            </p>
          </div>

          {/* Branding Process */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-brand-black text-center mb-8">Proses Branding Kami</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-white font-bold text-xl">1</span>
                </div>
                <h3 className="font-semibold text-brand-black mb-2">Research & Discovery</h3>
                <p className="text-brand-grey text-sm">Analisis kompetitor, target audience, dan positioning brand</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-white font-bold text-xl">2</span>
                </div>
                <h3 className="font-semibold text-brand-black mb-2">Concept Development</h3>
                <p className="text-brand-grey text-sm">Pengembangan konsep brand dan mood board visual</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-white font-bold text-xl">3</span>
                </div>
                <h3 className="font-semibold text-brand-black mb-2">Design Execution</h3>
                <p className="text-brand-grey text-sm">Eksekusi desain logo, color palette, dan typography</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-brand-white font-bold text-xl">4</span>
                </div>
                <h3 className="font-semibold text-brand-black mb-2">Brand Guidelines</h3>
                <p className="text-brand-grey text-sm">Penyusunan brand guideline untuk konsistensi aplikasi</p>
              </div>
            </div>
          </div>

          {/* Services Overview */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Brand Identity</h3>
              <p className="text-brand-grey text-sm">Logo, color palette, typography, dan elemen visual brand yang kohesif</p>
            </div>
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Brand Guidelines</h3>
              <p className="text-brand-grey text-sm">Panduan lengkap penggunaan brand untuk konsistensi di semua media</p>
            </div>
            <div className="text-center p-6 border border-brand-border rounded-lg">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-2">Brand Applications</h3>
              <p className="text-brand-grey text-sm">Aplikasi brand pada stationery, packaging, dan materi marketing</p>
            </div>
          </div>

          {/* Filter & Sort */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h2 className="text-2xl font-semibold text-brand-black">
              Paket Branding ({brandingProducts.length})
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

          {brandingProducts.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <p className="text-brand-grey">Belum ada paket branding yang tersedia saat ini.</p>
            </div>
          )}

          {/* Why Branding Matters */}
          <div className="mt-16 p-8 bg-gray-50 rounded-lg">
            <h2 className="text-2xl font-semibold text-brand-black text-center mb-8">Mengapa Branding Penting?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-brand-black mb-4">Manfaat Brand Identity yang Kuat:</h3>
                <ul className="space-y-3 text-brand-grey">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-brand-black rounded-full mr-3 mt-2"></span>
                    <span>Meningkatkan recognition dan recall brand di mata konsumen</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-brand-black rounded-full mr-3 mt-2"></span>
                    <span>Membangun kepercayaan dan kredibilitas bisnis</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-brand-black rounded-full mr-3 mt-2"></span>
                    <span>Diferensiasi dengan kompetitor di market</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-brand-black rounded-full mr-3 mt-2"></span>
                    <span>Konsistensi komunikasi di semua touchpoint</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-brand-black mb-4">Yang Anda Dapatkan:</h3>
                <ul className="space-y-3 text-brand-grey">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-brand-black rounded-full mr-3 mt-2"></span>
                    <span>Logo dalam berbagai format (AI, EPS, PNG, JPG)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-brand-black rounded-full mr-3 mt-2"></span>
                    <span>Color palette dan typography guidelines</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-brand-black rounded-full mr-3 mt-2"></span>
                    <span>Brand guidelines manual lengkap</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-brand-black rounded-full mr-3 mt-2"></span>
                    <span>Template stationery (kartu nama, kop surat)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center p-12 bg-gradient-to-r from-brand-black to-gray-800 text-brand-white rounded-lg">
            <h2 className="text-3xl font-bold mb-4">
              Siap Membangun Brand yang Memorable?
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Mulai perjalanan branding Anda hari ini. Konsultasi gratis untuk membahas 
              visi brand dan strategi yang tepat untuk bisnis Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6281347777683"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-white text-brand-black rounded-lg hover:bg-gray-100 transition-colors"
                data-testid="link-branding-consultation-whatsapp"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Konsultasi Gratis
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-gray-400 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors"
                data-testid="link-contact-branding"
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