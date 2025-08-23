import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/product-card";
import type { Product, Category } from "@shared/schema";

export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visibleProducts, setVisibleProducts] = useState(8);

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", selectedCategory],
    queryFn: async () => {
      const params = selectedCategory === "all" ? "" : `?category=${selectedCategory}`;
      const response = await fetch(`/api/products${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      return response.json();
    }
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const handleLoadMore = () => {
    setVisibleProducts(prev => prev + 8);
  };

  const displayedProducts = products?.slice(0, visibleProducts) || [];
  const hasMore = products && products.length > visibleProducts;

  return (
    <section id="services" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-semibold text-brand-black mb-4">Layanan Berdasarkan Kategori</h3>
          <p className="text-brand-grey text-lg">Temukan layanan terbaik untuk kebutuhan bisnis Anda</p>
        </div>
        
        {/* Category Filters */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {/* All Categories Button */}
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            className={`px-6 py-3 font-medium transition-colors ${
              selectedCategory === "all"
                ? "bg-brand-black text-brand-white hover:bg-gray-800"
                : "bg-brand-white border-brand-border text-brand-text hover:bg-brand-black hover:text-brand-white"
            }`}
            onClick={() => {
              setSelectedCategory("all");
              setVisibleProducts(8);
            }}
            data-testid="button-category-all"
          >
            Semua Layanan
          </Button>
          
          {/* Dynamic Categories */}
          {categories?.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.slug ? "default" : "outline"}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedCategory === category.slug
                  ? "bg-brand-black text-brand-white hover:bg-gray-800"
                  : "bg-brand-white border-brand-border text-brand-text hover:bg-brand-black hover:text-brand-white"
              }`}
              onClick={() => {
                setSelectedCategory(category.slug);
                setVisibleProducts(8);
              }}
              data-testid={`button-category-${category.slug}`}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-brand-border rounded-xl h-64 mb-4"></div>
                <div className="h-4 bg-brand-border rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-brand-border rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {hasMore && (
              <div className="text-center mt-12">
                <Button
                  onClick={handleLoadMore}
                  className="bg-brand-black text-brand-white px-8 py-3 hover:bg-gray-800 font-medium"
                  data-testid="button-load-more"
                >
                  Muat Lebih Banyak Layanan
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
