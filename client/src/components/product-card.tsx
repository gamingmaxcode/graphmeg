import { Link } from "wouter";
import { Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => `Rp ${price.toLocaleString('id-ID')}`;

  return (
    <Link href={`/product/${product.id}`}>
      <Card className="bg-brand-white hover:shadow-lg transition-shadow duration-300 cursor-pointer" data-testid={`card-product-${product.id}`}>
        <CardContent className="p-0">
          <div className="relative">
            <img 
              src={product.images[0]} 
              alt={product.name}
              className="w-full h-64 object-cover rounded-t-xl"
            />
            {product.isNew && (
              <span className="absolute top-3 left-3 bg-brand-black text-brand-white text-xs px-2 py-1 rounded-full">
                NEW
              </span>
            )}
          </div>
          <div className="p-6">
            <h4 className="font-medium text-brand-black mb-2" data-testid={`text-product-name-${product.id}`}>
              {product.name}
            </h4>
            <p className="text-brand-grey text-sm mb-3 line-clamp-2" data-testid={`text-product-description-${product.id}`}>
              {product.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-brand-black" data-testid={`text-product-price-${product.id}`}>
                {formatPrice(product.price)}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="text-brand-grey hover:text-brand-black transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // Handle wishlist functionality
                }}
                data-testid={`button-wishlist-${product.id}`}
              >
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
