import { useState } from "react";
import { X, Heart, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import type { Product } from "@shared/schema";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("black");

  if (!product) return null;

  const formatPrice = (price: number) => `$${(price / 100).toFixed(2)}`;

  const whatsappMessage = `Hi! I'm interested in ${product.name} - ${window.location.href}`;
  const whatsappUrl = `https://wa.me/${product.whatsappNumber?.replace('+', '')}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4"
            onClick={onClose}
            data-testid="button-close-modal"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>
        
        <div className="grid lg:grid-cols-2 gap-8 p-6">
          {/* Product Images */}
          <div>
            <div className="mb-4">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-96 object-cover rounded-xl"
                data-testid="img-modal-main"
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
                    data-testid={`button-modal-thumbnail-${index}`}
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
              <h3 className="text-2xl font-semibold text-brand-black mb-2" data-testid="text-modal-product-name">
                {product.name}
              </h3>
              <p className="text-brand-grey mb-4" data-testid="text-modal-product-description">
                {product.description}
              </p>
              <div className="text-3xl font-semibold text-brand-black mb-6" data-testid="text-modal-product-price">
                {formatPrice(product.price)}
              </div>
            </div>
            
            {/* Options */}
            <div className="mb-6">
              <h4 className="font-medium text-brand-black mb-3">Color Options</h4>
              <div className="flex space-x-3">
                {["black", "white", "grey"].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-colors ${
                      selectedColor === color 
                        ? "border-brand-black ring-2 ring-brand-black ring-offset-2" 
                        : "border-brand-border hover:border-brand-black"
                    } ${
                      color === "black" ? "bg-black" :
                      color === "white" ? "bg-white" : "bg-brand-grey"
                    }`}
                    data-testid={`button-modal-color-${color}`}
                  />
                ))}
              </div>
            </div>
            
            {/* Quantity */}
            <div className="mb-6">
              <h4 className="font-medium text-brand-black mb-3">Quantity</h4>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  data-testid="button-modal-decrease-quantity"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-12 text-center font-medium" data-testid="text-modal-quantity">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="button-modal-increase-quantity"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            {/* Checkout Options */}
            <div className="space-y-4">
              <h4 className="font-medium text-brand-black">Purchase Options</h4>
              
              {product.whatsappNumber && (
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors font-medium"
                  data-testid="link-modal-whatsapp"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                  Contact via WhatsApp
                </a>
              )}
              
              {product.shopeeLink && (
                <a 
                  href={product.shopeeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
                  data-testid="link-modal-shopee"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.84 2.05L16.71 10.9l4.13 8.86-4.84-2.26-4.84 2.26 4.13-8.86L11.16 2.05h4.84z"/>
                  </svg>
                  Buy on Shopee
                </a>
              )}

              <Button 
                variant="outline" 
                className="w-full"
                data-testid="button-modal-wishlist"
              >
                <Heart className="w-4 h-4 mr-2" />
                Add to Wishlist
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
