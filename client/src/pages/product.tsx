import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Heart, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Product } from "@shared/schema";

export default function Product() {
  const { id } = useParams<{ id: string }>();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("black");

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", id],
  });

  const { data: relatedProducts } = useQuery<Product[]>({
    queryKey: ["/api/products"],
    select: (products) => 
      products
        ?.filter(p => p.category === product?.category && p.id !== product?.id)
        .slice(0, 4) || [],
    enabled: !!product,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-brand-bg">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-brand-border rounded w-1/4 mb-8"></div>
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="h-96 bg-brand-border rounded-xl"></div>
              <div className="space-y-4">
                <div className="h-8 bg-brand-border rounded w-3/4"></div>
                <div className="h-4 bg-brand-border rounded w-1/2"></div>
                <div className="h-24 bg-brand-border rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-brand-bg">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-semibold text-brand-black mb-4">Layanan tidak ditemukan</h1>
            <Link href="/">
              <Button data-testid="button-back-home">Kembali ke Beranda</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => `Rp ${price.toLocaleString('id-ID')}`;

  const whatsappMessage = `Halo! Saya tertarik dengan layanan ${product.name} - ${window.location.href}`;
  const whatsappUrl = `https://wa.me/${product.whatsappNumber?.replace('+', '')}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-brand-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Link href="/">
          <Button 
            variant="ghost" 
            className="mb-8 text-brand-text hover:text-brand-black"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Layanan
          </Button>
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="mb-4">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-96 object-cover rounded-xl bg-brand-white"
                data-testid="img-product-main"
              />
            </div>
            
            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-full h-20 object-cover rounded-lg border-2 transition-colors ${
                      selectedImage === index 
                        ? "border-brand-black" 
                        : "border-brand-border hover:border-brand-grey"
                    }`}
                    data-testid={`button-thumbnail-${index}`}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-6">
              {product.isNew && (
                <span className="bg-brand-black text-brand-white text-xs px-2 py-1 rounded-full mb-3 inline-block">
                  NEW
                </span>
              )}
              <h1 className="text-3xl font-semibold text-brand-black mb-3" data-testid="text-product-name">
                {product.name}
              </h1>
              <p className="text-brand-grey mb-4 leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>
              <div className="text-3xl font-semibold text-brand-black mb-6" data-testid="text-product-price">
                {formatPrice(product.price)}
              </div>
            </div>

            {/* Service Options */}
            <div className="mb-6">
              <h4 className="font-medium text-brand-black mb-3">Pilihan Paket</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input type="radio" name="package" id="basic" className="text-brand-black" defaultChecked />
                  <label htmlFor="basic" className="text-brand-text">Paket Basic</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="radio" name="package" id="premium" className="text-brand-black" />
                  <label htmlFor="premium" className="text-brand-text">Paket Premium</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="radio" name="package" id="enterprise" className="text-brand-black" />
                  <label htmlFor="enterprise" className="text-brand-text">Paket Enterprise</label>
                </div>
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h4 className="font-medium text-brand-black mb-3">Jumlah</h4>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  data-testid="button-decrease-quantity"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-12 text-center font-medium" data-testid="text-quantity">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="button-increase-quantity"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Checkout Options */}
            <div className="space-y-4">
              <h4 className="font-medium text-brand-black">Opsi Pembelian</h4>
              
              {product.whatsappNumber && (
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-medium"
                  data-testid="link-whatsapp"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                  Hubungi via WhatsApp
                </a>
              )}
              
              {product.shopeeLink && (
                <a 
                  href={product.shopeeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
                  data-testid="link-shopee"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.84 2.05L16.71 10.9l4.13 8.86-4.84-2.26-4.84 2.26 4.13-8.86L11.16 2.05h4.84z"/>
                  </svg>
                  Beli di Shopee
                </a>
              )}

              <Button 
                variant="outline" 
                className="w-full"
                data-testid="button-wishlist"
              >
                <Heart className="w-4 h-4 mr-2" />
                Tambah ke Wishlist
              </Button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-brand-border pt-12">
            <h2 className="text-2xl font-semibold text-brand-black mb-8">Layanan Serupa</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer" data-testid={`card-related-${relatedProduct.id}`}>
                    <CardContent className="p-0">
                      <img 
                        src={relatedProduct.images[0]} 
                        alt={relatedProduct.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="p-4">
                        <h3 className="font-medium text-brand-black text-sm mb-1">
                          {relatedProduct.name}
                        </h3>
                        <span className="text-brand-grey text-sm">
                          {formatPrice(relatedProduct.price)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
