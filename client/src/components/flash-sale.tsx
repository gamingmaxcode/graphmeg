import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { useTimer } from "@/hooks/use-timer";

interface FlashSaleWithProduct {
  id: string;
  productId: string;
  discountPercentage: number;
  endDate: string;
  isActive: boolean;
  product: {
    id: string;
    name: string;
    price: number;
    images: string[];
  };
}

export default function FlashSale() {
  const { data: flashSales, isLoading } = useQuery<FlashSaleWithProduct[]>({
    queryKey: ["/api/flash-sales"],
  });

  // Use the first flash sale for the countdown timer
  const firstFlashSale = flashSales?.[0];
  const { hours, minutes, seconds } = useTimer(firstFlashSale?.endDate);

  const formatPrice = (price: number) => `Rp ${price.toLocaleString('id-ID')}`;
  const calculateSalePrice = (price: number, discount: number) => 
    Math.round(price * (1 - discount / 100));

  if (isLoading || !flashSales || flashSales.length === 0) {
    return null;
  }

  return (
    <section id="flash-sale" className="bg-brand-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-semibold text-brand-white mb-4">Flash Sale</h3>
          <p className="text-brand-grey text-lg mb-6">Penawaran terbatas pada item terpilih</p>
          
          {/* Countdown Timer */}
          <div className="flex justify-center space-x-6 mb-8">
            <div className="text-center">
              <div 
                className="bg-brand-white text-brand-black text-2xl font-bold rounded-lg px-4 py-2 min-w-[60px]"
                data-testid="text-timer-hours"
              >
                {hours.toString().padStart(2, '0')}
              </div>
              <div className="text-brand-grey text-sm mt-1">Jam</div>
            </div>
            <div className="text-center">
              <div 
                className="bg-brand-white text-brand-black text-2xl font-bold rounded-lg px-4 py-2 min-w-[60px]"
                data-testid="text-timer-minutes"
              >
                {minutes.toString().padStart(2, '0')}
              </div>
              <div className="text-brand-grey text-sm mt-1">Menit</div>
            </div>
            <div className="text-center">
              <div 
                className="bg-brand-white text-brand-black text-2xl font-bold rounded-lg px-4 py-2 min-w-[60px]"
                data-testid="text-timer-seconds"
              >
                {seconds.toString().padStart(2, '0')}
              </div>
              <div className="text-brand-grey text-sm mt-1">Detik</div>
            </div>
          </div>
        </div>
        
        {/* Flash Sale Products */}
        <div className="grid md:grid-cols-3 gap-6">
          {flashSales.slice(0, 3).map((flashSale) => (
            <Link key={flashSale.id} href={`/product/${flashSale.product.id}`}>
              <Card className="bg-brand-white hover:shadow-lg transition-shadow duration-300 cursor-pointer" data-testid={`card-flash-sale-${flashSale.product.id}`}>
                <CardContent className="p-0">
                  <img 
                    src={flashSale.product.images[0]} 
                    alt={flashSale.product.name}
                    className="w-full h-48 object-cover rounded-t-xl"
                  />
                  <div className="p-6">
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {flashSale.discountPercentage}% OFF
                    </span>
                    <h4 className="font-medium text-brand-black mt-3 mb-2">
                      {flashSale.product.name}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold text-brand-black">
                        {formatPrice(calculateSalePrice(flashSale.product.price, flashSale.discountPercentage))}
                      </span>
                      <span className="text-brand-grey line-through">
                        {formatPrice(flashSale.product.price)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
